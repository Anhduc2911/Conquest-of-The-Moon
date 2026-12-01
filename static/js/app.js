// SAE1-lunarnavigator - giao diện demo.
// Chú ý: số liệu trong object bên dưới là GIẢ LẬP, không phải dữ liệu tính từ NASA.
const canvas = document.getElementById("horizonChart");
const ctx = canvas.getContext("2d");
let currentView = "both";
let currentSite = "site01";

const sites = {
  site01: { name: "Site 01 — Connecting ridge", lat: -89.0, lon: 0.0, sunAz: 82, sunEl: 12, earthAz: 132, earthEl: 8 },
  site04: { name: "Site 04 — Shackleton rim", lat: -89.4, lon: 0.8, sunAz: 96, sunEl: 7, earthAz: 115, earthEl: 5 },
  site07: { name: "Site 07 — Peak near Shackleton", lat: -89.2, lon: 1.1, sunAz: 74, sunEl: 10, earthAz: 143, earthEl: 9 },
  site11: { name: "Site 11 — de Gerlache rim", lat: -88.8, lon: 2.0, sunAz: 105, sunEl: 5, earthAz: 121, earthEl: 11 },
  site20: { name: "Site 20 — Leibnitz beta plateau", lat: -85.0, lon: 25.0, sunAz: 88, sunEl: 14, earthAz: 138, earthEl: 6 },
  site23: { name: "Site 23 — Malapert massif", lat: -85.0, lon: 0, sunAz: 90, sunEl: 9, earthAz: 125, earthEl: 7 }
};
// Sửa lỗi cố ý tránh nhầm: Site 23 tọa độ minh họa 85.0°S, 0.0°E.
sites.site23.lat = -85.0;
sites.site23.lon = 0.0;

const range = { minAz: 35, maxAz: 165, minEl: -8, maxEl: 22, left: 45, right: 18, top: 20, bottom: 35 };
function terrain(az) {
  const t = (az - range.minAz) / 11;
  return 1.8 * Math.sin(t * 1.12) + 1.1 * Math.cos(t * .57) - .5;
}
function xMap(az, w) {
  return range.left + (az - range.minAz) / (range.maxAz - range.minAz) * (w - range.left - range.right);
}
function yMap(el, h) {
  return range.top + (range.maxEl - el) / (range.maxEl - range.minEl) * (h - range.top - range.bottom);
}
function draw() {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const w = rect.width, h = rect.height;
  ctx.clearRect(0, 0, w, h);

  ctx.font = "11px Segoe UI, Arial";
  for (let el = -5; el <= 20; el += 5) {
    const y = yMap(el, h);
    ctx.beginPath(); ctx.setLineDash([3, 6]); ctx.strokeStyle = "rgba(160,180,205,.22)";
    ctx.moveTo(range.left, y); ctx.lineTo(w - range.right, y); ctx.stroke();
    ctx.setLineDash([]); ctx.fillStyle = "#9eacc0"; ctx.fillText(`${el}°`, 8, y + 4);
  }
  const zeroY = yMap(0, h);
  ctx.beginPath(); ctx.setLineDash([6, 5]); ctx.strokeStyle = "#8795a8";
  ctx.moveTo(range.left, zeroY); ctx.lineTo(w - range.right, zeroY); ctx.stroke(); ctx.setLineDash([]);

  const pts = [];
  for (let i = 0; i <= 180; i++) {
    const az = range.minAz + i / 180 * (range.maxAz - range.minAz);
    pts.push({ x: xMap(az, w), y: yMap(terrain(az), h) });
  }
  ctx.beginPath(); ctx.moveTo(pts[0].x, zeroY); pts.forEach(p => ctx.lineTo(p.x, p.y)); ctx.lineTo(pts.at(-1).x, zeroY); ctx.closePath();
  ctx.fillStyle = "rgba(206,174,128,.22)"; ctx.fill();
  ctx.beginPath(); pts.forEach((p,i)=> i ? ctx.lineTo(p.x,p.y) : ctx.moveTo(p.x,p.y));
  ctx.strokeStyle = "#e5c99b"; ctx.lineWidth = 2.5; ctx.stroke();

  const site = sites[currentSite];
  const bodies = [
    { key:"sun", name:"Mặt Trời", az:site.sunAz, el:site.sunEl, color:"#f2c66d" },
    { key:"earth", name:"Trái Đất", az:site.earthAz, el:site.earthEl, color:"#79bdf2" }
  ];
  bodies.forEach(b => {
    const visible = currentView === "both" || currentView === b.key;
    const ground = terrain(b.az);
    const aboveTerrain = b.el > ground;
    const status = document.getElementById(`${b.key}Status`);
    const elevation = document.getElementById(`${b.key}Elevation`);
    elevation.textContent = `${b.el >= 0 ? "+" : ""}${b.el.toFixed(1)}°`;
    status.textContent = `Demo · địa hình tại phương vị: ${ground.toFixed(1)}° · ${aboveTerrain ? "cao hơn địa hình" : "thấp hơn địa hình"}`;
    if (!visible) return;
    const x = xMap(b.az,w), y = yMap(b.el,h);
    ctx.beginPath(); ctx.arc(x,y,14,0,Math.PI*2); ctx.fillStyle=b.color; ctx.globalAlpha=.17; ctx.fill(); ctx.globalAlpha=1;
    ctx.beginPath(); ctx.arc(x,y,6,0,Math.PI*2); ctx.fillStyle=b.color; ctx.fill(); ctx.strokeStyle="#fff"; ctx.lineWidth=1.5; ctx.stroke();
    ctx.font="bold 12px Segoe UI, Arial"; ctx.fillStyle=b.color; ctx.fillText(b.name,x+11,y-11);
  });

  const labels = [{az:37.5,t:"Đông Bắc · 37,5°"},{az:97.5,t:"Đông · 97,5°"},{az:157.5,t:"Nam · 157,5°"}];
  ctx.font="11px Segoe UI, Arial"; ctx.fillStyle="#9eacc0";
  labels.forEach(o=>{const x=xMap(o.az,w);ctx.fillText(o.t,Math.min(w-ctx.measureText(o.t).width-3,Math.max(3,x-ctx.measureText(o.t).width/2)),h-9)});
  document.getElementById("siteCoordinates").textContent = `${Math.abs(site.lat).toFixed(1)}°S · ${site.lon.toFixed(1)}°E`;
}
document.querySelectorAll(".view-btn").forEach(btn => btn.addEventListener("click", () => {
  currentView = btn.dataset.view;
  document.querySelectorAll(".view-btn").forEach(b => b.classList.toggle("active", b === btn));
  draw();
}));
document.getElementById("siteSelect").addEventListener("change", e => { currentSite = e.target.value; draw(); });
document.getElementById("refreshBtn").addEventListener("click", draw);
window.addEventListener("resize", draw);

// Simple bilingual UI dictionary. Technical proper names and source titles remain unchanged.
const translations = {
  en: {
    navNavigator:"Navigator",navGuide:"User guide",navSources:"Data sources",prototype:"Prototype",
    eyebrow:"NASA SPACE APPS CHALLENGE 2026 · CONCEPT PROTOTYPE",
    heroTitle:"Explore suitable landing locations at the lunar South Pole",
    heroCopy:"Visualize the Sun angle, Earth visibility, and local terrain at a candidate location.",
    heroNote:"This is an independent team project, not an official or NASA-endorsed application.",
    navigatorTitle:"Landing site dashboard",controls:"Survey settings",siteLabel:"Survey area",
    dateLabel:"Survey time (UTC)",viewLabel:"Celestial body view",sunOnly:"Sun",earthOnly:"Earth",both:"Both",
    update:"Update view",demoWarning:"Markers currently use illustrative coordinates; they are not real-time SPICE calculations.",
    terrainProfile:"TERRAIN PROFILE",horizonTitle:"Horizon profile at landing site",sun:"Sun",earth:"Earth",
    terrain:"Terrain horizon",zero:"Horizontal plane 0°",chartCaption:"Illustration of elevation angles relative to terrain. Do not use for landing decisions.",
    sunElevation:"Sun elevation",earthElevation:"Earth elevation",solarMetric:"Solar illumination",commMetric:"Direct-to-Earth link",
    notCalculated:"Not calculated from NASA data",guideTitle:"How to use this website",
    guide1Title:"Choose a region",guide1Text:"Choose a survey region near the lunar South Pole. Site 01, 04, 07, 11, 20, and 23 correspond to regions for which NASA GSFC PGDA publishes LOLA topography products.",
    guide2Title:"Choose a time",guide2Text:"Choose a UTC date and time for the survey. In this version, the time is displayed but does not recalculate celestial positions.",
    guide3Title:"Compare celestial bodies",guide3Text:"Choose Sun, Earth, or Both. The Sun relates to illumination and potential solar power; Earth relates to visibility and direct communications.",
    guide4Title:"Read the chart",guide4Text:"The horizontal axis is azimuth; the vertical axis is elevation. A marker above the terrain horizon means it is not geometrically blocked in this simplified model.",
    guide5Title:"Understand limitations",guide5Text:"Positive elevation alone does not prove radio connectivity or sufficient power. A robust analysis needs finite-disc geometry, suitable terrain resolution, time, link budgets, and engineering constraints.",
    guide6Title:"Check the sources",guide6Text:"Open Data Sources to inspect the original NASA/JPL pages, the available data types, and the intended use. Never treat illustrative values as scientific results.",
    sourcesTitle:"Data sources & references",sourcesIntro:"The sources below are primary references for the scientific version. This demo has not yet downloaded or processed these raster/ephemeris datasets.",
    sourceChallenge:"The challenge asks for an intuitive tool to compare locations and dates, visualizing Sun and Earth positions relative to the horizon to assess solar-power potential and direct-to-Earth communication windows.",
    sourceLola:"High-resolution topography derived from the LOLA laser altimeter aboard the Lunar Reconnaissance Orbiter. The page provides DEMs, slope maps, and uncertainty estimates for lunar South Pole regions.",
    sourceIllum:"Describes using LOLA data to model polar illumination over long periods, with products for solar illumination and Earth visibility.",
    sourceSpice:"SPICE provides ancillary data and software for observation geometry, including positions, lighting angles, and celestial events. It is the planned route for time-dependent Sun/Earth geometry.",
    sourceSouthPole:"NASA explains South Pole challenges: rugged terrain, low Sun angles, permanently shadowed regions, extreme temperatures, and terrain effects on illumination and surface operations.",
    sourceLro:"Overview of LRO instruments: LOLA measures topography and slopes; LROC images support assessment of terrain, resources, hazards, and landing areas.",
    methodTitle:"Method transparency",methodText:"In this version, the chart and elevation values are simulated data in static/js/app.js, used only to test the interface. The NASA references above are cited sources; this does not mean the app has downloaded, processed, or validated those datasets. Next steps: load LOLA DEM/GeoTIFF, use consistent coordinate frames and time standards, calculate geometry with SPICE or an equivalent workflow, and validate the results.",
    footerText:"Independent prototype · Scientific references credited in Data Provenance"
  },
  vi: {
    navNavigator:"Navigator",navGuide:"Hướng dẫn",navSources:"Nguồn dữ liệu",prototype:"Bản thử nghiệm",
    eyebrow:"NASA SPACE APPS CHALLENGE 2026 · BẢN MẪU Ý TƯỞNG",
    heroTitle:"Tìm vị trí đáp phù hợp ở cực Nam Mặt Trăng",
    heroCopy:"Quan sát góc Mặt Trời, khả năng liên lạc với Trái Đất và địa hình tại vị trí khảo sát.",
    heroNote:"Đây là sản phẩm độc lập của nhóm, không phải ứng dụng chính thức hay được NASA chứng nhận.",
    navigatorTitle:"Bảng điều hướng địa điểm",controls:"Thiết lập khảo sát",siteLabel:"Khu vực khảo sát",
    dateLabel:"Thời điểm khảo sát (UTC)",viewLabel:"Hiển thị thiên thể",sunOnly:"Mặt Trời",earthOnly:"Trái Đất",both:"Cả hai",
    update:"Cập nhật hiển thị",demoWarning:"Các marker hiện dùng tọa độ minh họa, chưa phải phép tính SPICE theo thời gian thực.",
    terrainProfile:"TERRAIN PROFILE",horizonTitle:"Đường chân trời tại điểm đáp",sun:"Mặt Trời",earth:"Trái Đất",
    terrain:"Đường chân trời địa hình",zero:"Mặt phẳng ngang 0°",chartCaption:"Biểu đồ minh họa cách đọc góc cao so với địa hình. Không dùng để quyết định hạ cánh.",
    sunElevation:"Góc cao Mặt Trời",earthElevation:"Góc cao Trái Đất",solarMetric:"Chiếu sáng",commMetric:"Liên lạc trực tiếp",
    notCalculated:"Chưa tính từ dữ liệu NASA",guideTitle:"Hướng dẫn sử dụng website",
    guide1Title:"Chọn khu vực",guide1Text:"Mở danh sách khu vực và chọn một địa điểm khảo sát ở gần cực Nam. Các tên Site 01, 04, 07, 11, 20 và 23 tương ứng với những vùng có sản phẩm địa hình LOLA do nhóm PGDA tại NASA GSFC công bố.",
    guide2Title:"Chọn thời điểm",guide2Text:"Chọn ngày giờ UTC để xác định thời điểm muốn khảo sát. Ở phiên bản hiện tại, thời gian chỉ được hiển thị; mô hình chưa tính lại vị trí thiên thể theo thời gian.",
    guide3Title:"So sánh thiên thể",guide3Text:"Chọn Mặt Trời, Trái Đất hoặc Cả hai. Mặt Trời liên quan đến điều kiện chiếu sáng và tiềm năng cấp điện; Trái Đất liên quan đến khả năng quan sát và duy trì liên lạc trực tiếp.",
    guide4Title:"Đọc biểu đồ",guide4Text:"Trục ngang biểu diễn phương vị; trục dọc biểu diễn góc cao. Marker nằm cao hơn đường chân trời địa hình nghĩa là thiên thể hình học không bị địa hình che khuất trong mô hình đơn giản.",
    guide5Title:"Đọc giới hạn",guide5Text:"Góc cao dương không tự động chứng minh có liên lạc vô tuyến hay đủ năng lượng. Cần mô hình đĩa thiên thể, địa hình độ phân giải phù hợp, thời gian, đường truyền và các ràng buộc kỹ thuật khác.",
    guide6Title:"Kiểm tra nguồn",guide6Text:"Mở phần Nguồn dữ liệu để xem trang NASA/JPL gốc, loại dữ liệu có thể lấy, và cách nhóm dự kiến sử dụng. Không coi số minh họa là kết quả khoa học.",
    sourcesTitle:"Nguồn dữ liệu & tài liệu tham khảo",sourcesIntro:"Các nguồn dưới đây là tài liệu gốc để phát triển phiên bản khoa học. Bản demo hiện chưa tải hay xử lý trực tiếp các raster/ephemeris này.",
    sourceChallenge:"Đề bài yêu cầu xây dựng công cụ trực quan giúp so sánh địa điểm và thời gian, hiển thị vị trí Mặt Trời/Trái Đất so với chân trời để đánh giá tiềm năng điện mặt trời và cửa sổ liên lạc trực tiếp với Trái Đất.",
    sourceLola:"Bộ dữ liệu địa hình độ phân giải cao từ máy đo cao laser LOLA trên Lunar Reconnaissance Orbiter. Trang cung cấp DEM, bản đồ độ dốc và ước lượng độ bất định cho các khu vực cực Nam.",
    sourceIllum:"Tài liệu mô tả cách dùng dữ liệu LOLA để mô hình hóa chiếu sáng vùng cực trong thời gian dài, đồng thời cung cấp sản phẩm về chiếu sáng Mặt Trời và khả năng nhìn thấy Trái Đất.",
    sourceSpice:"SPICE cung cấp dữ liệu phụ trợ và công cụ để tính hình học quan sát như vị trí, góc chiếu sáng và sự kiện thiên thể. Đây là hướng tích hợp cho tính toán vị trí Mặt Trời/Trái Đất theo thời gian.",
    sourceSouthPole:"NASA giải thích các thách thức ở cực Nam: địa hình gồ ghề, Mặt Trời thấp sát chân trời, vùng tối vĩnh viễn, nhiệt độ cực đoan và ảnh hưởng của địa hình đến chiếu sáng cũng như hoạt động bề mặt.",
    sourceLro:"Giới thiệu các thiết bị LRO: LOLA đo địa hình/độ dốc, LROC chụp ảnh độ phân giải cao hỗ trợ nhận diện địa hình, tài nguyên và nguy cơ tại các khu vực hạ cánh.",
    methodTitle:"Minh bạch phương pháp",methodText:"Trong bản hiện tại, biểu đồ và góc cao là dữ liệu giả lập viết trong static/js/app.js để kiểm tra thao tác giao diện. Nguồn NASA ở trên là nguồn tham khảo được ghi rõ, không có nghĩa ứng dụng đã tải, xử lý hoặc xác thực dữ liệu đó. Bước tiếp theo là nạp DEM LOLA/GeoTIFF, chọn hệ tọa độ và mốc thời gian nhất quán, sau đó tính hình học bằng SPICE hoặc quy trình tương đương và kiểm chứng kết quả.",
    footerText:"Prototype độc lập · Nguồn khoa học được ghi công tại mục Data Provenance"
  }
};
let language = "vi";
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[next][key]) el.textContent = translations[next][key];
  });
  document.getElementById("langToggle").textContent = next === "vi" ? "EN" : "VI";
}
document.getElementById("langToggle").addEventListener("click", () => setLanguage(language === "vi" ? "en" : "vi"));
setLanguage("vi");
draw();
