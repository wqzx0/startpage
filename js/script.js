"use strict";

const projectRoot = new URL("../", document.currentScript.src);
const $ = id => document.getElementById(id);
function safeUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {
    return null;
  }
  return null;
}

const calendar = new Intl.DateTimeFormat("en-US", {
  weekday: "long", month: "long", day: "numeric"
});
let clockTimer;
function updateClock() {
  clearTimeout(clockTimer);
  const now = new Date();
  const hours = now.getHours();
  const twelve = startPage.clockFormat === "12";
  const hour = twelve ? hours % 12 || 12 : hours;
  const minutes = String(now.getMinutes()).padStart(2, "0");
  $("time").textContent = String(hour).padStart(2, "0") + ":" + minutes;
  $("time").dateTime = String(hours).padStart(2, "0") + ":" + minutes;
  $("period").textContent = twelve ? (hours < 12 ? "AM" : "PM") : "";
  $("date").textContent = calendar.format(now);
  $("date").dateTime = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map(part => String(part).padStart(2, "0")).join("-");
  const greeting = hours < 12 ? "Good morning" : hours < 18 ? "Good afternoon" : "Good evening";
  $("greeting").textContent = greeting + ",";
  $("display-name").textContent = startPage.name + ".";
  clockTimer = setTimeout(updateClock, 60000 - Date.now() % 60000);
}
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) updateClock();
});

function icon(name) {
  const namespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(namespace, "svg");
  const use = document.createElementNS(namespace, "use");
  use.setAttribute("href", "#icon-" + name);
  svg.setAttribute("aria-hidden", "true");
  svg.append(use);
  return svg;
}

const filters = $("filters");
for (const category of Object.keys(startPage.bookmarks)) {
  const button = document.createElement("button");
  button.dataset.category = category;
  button.textContent = category;
  button.setAttribute("aria-pressed", "false");
  filters.append(button);
}
function filterBookmarks() {
  const selection = filters.querySelector('[aria-pressed="true"]').dataset.category;
  for (const card of $("bookmarks").children) {
    card.hidden = Boolean(selection && card.dataset.category !== selection);
  }
  $("bookmarks").classList.toggle("filtered", Boolean(selection));
}
filters.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  filters.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
  button.setAttribute("aria-pressed", "true");
  filterBookmarks();
});

function renderBookmarks() {
  for (const [category, group] of Object.entries(startPage.bookmarks)) {
    const card = document.createElement("section");
    card.className = "card";
    card.dataset.category = category;
    const heading = document.createElement("h2");
    heading.append(icon(group.icon || "layers"), category);
    card.append(heading);

    for (const [name, address, symbol] of group.links) {
      const url = safeUrl(address);
      if (!url) continue;
      const link = document.createElement("a");
      link.href = url;
      link.title = name;
      const label = document.createElement("span");
      label.textContent = name;
      link.append(icon(symbol || "link"), label, icon("arrow-up-right"));
      card.append(link);
    }
    $("bookmarks").append(card);
  }
}

function applyAppearance() {
  $("brand-name").textContent = startPage.name;
  const profileLink = safeUrl(startPage.profileLink);
  if (profileLink) $("brand").href = profileLink;
  document.querySelectorAll(".brand img, .portrait img").forEach(image => {
    image.src = new URL(startPage.avatar, projectRoot).href;
  });
  document.querySelector('link[rel="icon"]').href = new URL(startPage.avatar, projectRoot).href;

  const { color, image, grid } = startPage.background;
  const root = document.documentElement;
  root.style.setProperty("--background", color);
  if (image) {
    const path = JSON.stringify(new URL(image, projectRoot).href);
    root.style.setProperty("--wallpaper", "linear-gradient(#0009, #0009), url(" + path + ")");
  }
  const [r, g, b] = color.slice(1).match(/../g).map(hex => parseInt(hex, 16));
  document.body.classList.toggle("light", !image && r * .299 + g * .587 + b * .114 > 150);
  document.body.classList.toggle("grid", grid);
}

applyAppearance();
updateClock();
renderBookmarks();
