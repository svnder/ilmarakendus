const CONDITIONS = {
  clear: "Selge",
  cloudy: "Pilves",
  rain: "Vihm",
  snow: "Lumesadu",
};

const CLOUD = '<path d="M14 34a8 8 0 0 1 1-15.9A11 11 0 0 1 36 20a7 7 0 0 1-1 14z"/>';

const ICONS = {
  clear: '<circle cx="24" cy="24" r="8"/><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11.3 11.3l3.5 3.5M33.2 33.2l3.5 3.5M36.7 11.3l-3.5 3.5M14.8 33.2l-3.5 3.5"/>',
  cloudy: CLOUD,
  rain: CLOUD + '<path d="M17 39l-2 5M25 39l-2 5M33 39l-2 5"/>',
  snow: CLOUD + '<path d="M16 41h.01M24 41h.01M32 41h.01M20 45h.01M28 45h.01"/>',
};

const $ = (id) => document.getElementById(id);

const icon = (type) => `<svg viewBox="0 0 48 48">${ICONS[type]}</svg>`;

function degrees(value) {
  const rounded = Math.round(value) || 0; // väldib tulemust "-0"
  return `${String(rounded).replace("-", "−")}°`;
}

const decimal = (value) => value.toLocaleString("et-EE");

// Kõige külmem on kell 2, kõige soojem kell 14.
// Pärast kella 14 jahtub ilm järgmise päeva miinimumini, nii ei teki südaööl hüpet.
function tempAt(days, dayIndex, hour) {
  const today = days[dayIndex];
  const warming = hour >= 2 && hour < 14;
  const coldest = hour >= 14 ? days[dayIndex + 1][0] : today[0];
  const warmest = hour < 2 && dayIndex > 0 ? days[dayIndex - 1][1] : today[1];
  const progress = warming ? (hour - 2) / 12 : ((hour + 10) % 24) / 12;
  const wave = (1 - Math.cos(progress * Math.PI)) / 2; // sujuv üleminek 0 -> 1
  const [from, to] = warming ? [coldest, warmest] : [warmest, coldest];
  return from + (to - from) * wave;
}

function nextHours(city, startHour) {
  return Array.from({ length: 24 }, (_, i) => {
    const hour = (startHour + i) % 24;
    const dayIndex = startHour + i >= 24 ? 1 : 0;
    return { hour, temp: tempAt(city.days, dayIndex, hour), type: city.days[dayIndex][2] };
  });
}

function renderNow(city, now) {
  const [, , type, rain] = city.days[0];
  document.body.dataset.weather = type;
  $("city").textContent = city.name;
  $("temp").textContent = degrees(now.temp);
  $("condition").textContent = CONDITIONS[type];
  $("icon").innerHTML = icon(type);
  $("details").innerHTML = `
    <div><dt>Tuul</dt><dd>${city.wind} m/s</dd></div>
    <div><dt>Õhuniiskus</dt><dd>${city.humidity}%</dd></div>
    <div><dt>Sademed</dt><dd>${decimal(rain)} mm</dd></div>`;
}

function renderHours(hours) {
  const temps = hours.map((h) => h.temp);
  const min = Math.min(...temps);
  const span = Math.max(...temps) - min || 1;

  $("hours").innerHTML = hours
    .map((h, i) => `
      <div class="hour">
        <span class="hour-temp">${degrees(h.temp)}</span>
        <span class="hour-bar" style="height:${12 + ((h.temp - min) / span) * 60}px"></span>
        <span>${i === 0 ? "Praegu" : String(h.hour).padStart(2, "0")}</span>
      </div>`)
    .join("");
  $("hours").scrollLeft = 0;
}

function renderDays(days) {
  const low = Math.min(...days.map((d) => d[0]));
  const high = Math.max(...days.map((d) => d[1]));
  const percent = (value) => ((value - low) / (high - low)) * 100;

  $("days").innerHTML = days
    .map(([min, max, type], i) => {
      const date = new Date();
      date.setDate(date.getDate() + i);
      const label = i === 0 ? "Täna" : date.toLocaleDateString("et-EE", { weekday: "long" });
      return `
        <li>
          <span class="day-name">${label}</span>
          <span class="day-icon" role="img" aria-label="${CONDITIONS[type]}">${icon(type)}</span>
          <span class="day-temp">${degrees(min)}</span>
          <span class="range"><span style="left:${percent(min)}%;right:${100 - percent(max)}%"></span></span>
          <span class="day-temp">${degrees(max)}</span>
        </li>`;
    })
    .join("");
}

function show(name) {
  const city = CITIES.find((c) => c.name === name) || CITIES[0];
  const hours = nextHours(city, new Date().getHours());

  renderNow(city, hours[0]);
  renderHours(hours);
  renderDays(city.days);

  document.querySelectorAll("#cities button").forEach((button) => {
    button.setAttribute("aria-pressed", button.textContent === city.name);
  });
  try { localStorage.setItem("city", city.name); } catch {}
}

CITIES.forEach((city) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = city.name;
  button.addEventListener("click", () => show(city.name));
  $("cities").append(button);
});

let saved = null;
try { saved = localStorage.getItem("city"); } catch {}
show(saved);
