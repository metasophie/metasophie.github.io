const places = [
  {
    id: "dunhuang",
    name: "敦煌莫高窟",
    coordinates: [40.0372, 94.8091],
    travelTime: "2025-04-18 至 2025-04-21",
    historyPeriod: "十六国至元代，约 366-1368",
    timeline: { start: 366, end: 1368, label: "0366/1368" },
    summary: "沙漠边缘的石窟群，适合记录壁画、洞窟编号和路线动线。",
    note: "下午的光线落在崖壁上时，颜色会变得很温和。这里以后可以继续细分每个洞窟的笔记。",
    photo:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23d7b985'/%3E%3Cpath d='M0 430 C160 370 260 450 410 382 S650 318 800 378 L800 600 L0 600Z' fill='%23b8872b'/%3E%3Cpath d='M78 170 H720 V438 H78Z' fill='%23845f3c'/%3E%3Cpath d='M130 226 H668 V438 H130Z' fill='%23342325'/%3E%3Ccircle cx='400' cy='178' r='60' fill='%23efd8a6'/%3E%3C/svg%3E",
    caption: "照片占位：石窟、沙丘或旅行照片可以放在这里",
  },
  {
    id: "xian",
    name: "西安城墙",
    coordinates: [34.2658, 108.9534],
    travelTime: "2024-10-02 至 2024-10-04",
    historyPeriod: "明代城墙主体，约 1370-1378",
    timeline: { start: 1370, end: 1378, label: "1370/1378" },
    summary: "城市肌理很清楚的地点，适合记录骑行路线、门楼和博物馆串联。",
    note: "傍晚从城墙上看街区灯光亮起来，古城与现代道路的边界特别明显。",
    photo:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23b7d4d0'/%3E%3Cpath d='M0 380 H800 V600 H0Z' fill='%237f8d68'/%3E%3Cpath d='M95 300 H705 V398 H95Z' fill='%238b5e3c'/%3E%3Cpath d='M150 245 H650 L600 300 H200Z' fill='%23a94f31'/%3E%3Cpath d='M265 188 H535 L490 245 H310Z' fill='%235c3429'/%3E%3C/svg%3E",
    caption: "照片占位：城墙、门楼或街区视角",
  },
  {
    id: "datong",
    name: "云冈石窟",
    coordinates: [40.1096, 113.122],
    travelTime: "2025-07-12 至 2025-07-14",
    historyPeriod: "北魏，约 460-524",
    timeline: { start: 460, end: 524, label: "0460/0524" },
    summary: "大型佛教石窟遗址，适合记录造像风格、洞窟年代和参观顺序。",
    note: "如果以后接入时间轴，可以把洞窟编号、开凿阶段和朝代事件一起联动展示。",
    photo:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23c9d8c2'/%3E%3Cpath d='M0 352 C140 250 278 300 392 210 S624 184 800 260 L800 600 L0 600Z' fill='%23988a68'/%3E%3Ccircle cx='410' cy='278' r='74' fill='%23d6c49d'/%3E%3Crect x='350' y='330' width='120' height='160' rx='58' fill='%235f5044'/%3E%3C/svg%3E",
    caption: "照片占位：石窟外景或造像细节",
  },
  {
    id: "liangzhu",
    name: "良渚古城遗址",
    coordinates: [30.3964, 119.9542],
    travelTime: "2024-05-01 至 2024-05-02",
    historyPeriod: "新石器时代晚期，约前 3300-前 2300",
    timeline: { start: -3300, end: -2300, label: "-3300/-2300" },
    summary: "水利系统、城址和玉器文明很适合做成时间轴与空间图层。",
    note: "这里的历史时段跨度较早，数据结构已经用负数年份保留，之后可以直接接时间轴组件。",
    photo:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23c7dfd5'/%3E%3Cpath d='M0 420 C130 382 230 430 350 390 S560 340 800 392 L800 600 L0 600Z' fill='%2377a883'/%3E%3Cpath d='M70 500 C210 450 350 488 496 430 S690 402 800 430' fill='none' stroke='%234d8fa8' stroke-width='34'/%3E%3Ccircle cx='405' cy='285' r='82' fill='%239ac1a6'/%3E%3Ccircle cx='405' cy='285' r='42' fill='%23e9f1ee'/%3E%3C/svg%3E",
    caption: "照片占位：遗址公园、水系或博物馆展品",
  },
];

const fields = {
  name: document.querySelector("#place-name"),
  summary: document.querySelector("#place-summary"),
  travelTime: document.querySelector("#travel-time"),
  historyPeriod: document.querySelector("#history-period"),
  timeline: document.querySelector("#timeline-range"),
  photo: document.querySelector("#place-photo"),
  caption: document.querySelector("#photo-caption"),
  note: document.querySelector("#place-note"),
};

const markers = new Map();
let activePlace = places[0];

function formatYear(year) {
  return year < 0 ? `公元前 ${Math.abs(year)}` : `公元 ${year}`;
}

function createIcon(place) {
  const isActive = place.id === activePlace.id;
  return L.divIcon({
    className: "",
    html: `<div class="atlas-marker${isActive ? " is-active" : ""}"><span>旅</span></div>`,
    iconSize: [42, 42],
    iconAnchor: [21, 42],
    popupAnchor: [0, -38],
  });
}

function renderPlace(place, shouldMoveMap = true) {
  activePlace = place;
  fields.name.textContent = place.name;
  fields.summary.textContent = place.summary;
  fields.travelTime.textContent = place.travelTime;
  fields.historyPeriod.textContent = place.historyPeriod;
  fields.timeline.textContent = `${formatYear(place.timeline.start)} - ${formatYear(
    place.timeline.end,
  )} (${place.timeline.label})`;
  fields.photo.src = place.photo;
  fields.photo.alt = `${place.name}的旅行照片`;
  fields.caption.textContent = place.caption;
  fields.note.textContent = place.note;

  markers.forEach((marker, placeId) => {
    const item = places.find((candidate) => candidate.id === placeId);
    marker.setIcon(createIcon(item));
  });

  if (shouldMoveMap) {
    travelMap.flyTo(place.coordinates, Math.max(travelMap.getZoom(), 7), {
      duration: 0.8,
    });
  }
}

const travelMap = L.map("travel-map", {
  center: [35.8, 105.2],
  zoom: 4,
  minZoom: 3,
  maxZoom: 18,
  scrollWheelZoom: true,
  worldCopyJump: true,
});

const openStreetMap = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
});

const terrainMap = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
  maxZoom: 17,
  attribution:
    'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, SRTM | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a>',
});

openStreetMap.addTo(travelMap);

L.control
  .layers(
    {
      "OpenStreetMap": openStreetMap,
      "地形图": terrainMap,
    },
    {},
    { position: "topright" },
  )
  .addTo(travelMap);

places.forEach((place) => {
  const marker = L.marker(place.coordinates, { icon: createIcon(place) })
    .addTo(travelMap)
    .bindTooltip(place.name, {
      className: "atlas-tooltip",
      direction: "top",
      offset: [0, -34],
    })
    .bindPopup(`<strong>${place.name}</strong><br>${place.historyPeriod}`);

  marker.on("click", () => renderPlace(place, false));
  markers.set(place.id, marker);
});

renderPlace(activePlace, false);
