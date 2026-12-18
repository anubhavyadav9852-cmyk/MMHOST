/* =====================================================
   EDIT THIS PART ONLY: links and plans
   ===================================================== */
const CONFIG = {
  // Put your permanent Discord invite here (the old one expired)
  discord: "https://discord.gg/YOUR-INVITE-CODE",
  panel: "https://mmhost.indevs.in/",

  // price: number in rupees, or null to show "Ask on Discord"
  plans: [
    { ram: 2,  price: 49,   cpu: "100%", disk: "10 GB NVMe SSD", for: "Small SMP / friends" },
    { ram: 4,  price: null, cpu: "150%", disk: "20 GB NVMe SSD", for: "Plugins / small community" },
    { ram: 6,  price: null, cpu: "200%", disk: "30 GB NVMe SSD", for: "Modded / medium SMP", popular: true },
    { ram: 8,  price: null, cpu: "250%", disk: "40 GB NVMe SSD", for: "Large SMP / modpacks" },
    { ram: 12, price: null, cpu: "300%", disk: "60 GB NVMe SSD", for: "Big networks" },
    { ram: 20, price: null, cpu: "400%", disk: "100 GB NVMe SSD", for: "Heavy networks / mods" }
  ]
};
/* ===================================================== */

// links
document.querySelectorAll("[data-link]").forEach(a => {
  a.href = CONFIG[a.dataset.link];
});

// plans
const grid = document.getElementById("planGrid");
CONFIG.plans.forEach(p => {
  const el = document.createElement("article");
  el.className = "card rgb-card plan" + (p.popular ? " popular" : "");
  const price = p.price == null
    ? '<div class="price ask">Ask on Discord</div>'
    : '<div class="price">₹' + p.price + ' <small>/ month</small></div>';
  el.innerHTML =
    (p.popular ? '<span class="badge">Popular</span>' : "") +
    '<span class="tag">Hosting plan</span>' +
    "<h3>" + p.ram + "GB</h3>" + price +
    '<p class="for">' + p.for + "</p>" +
    '<dl><div><dt>RAM</dt><dd>' + p.ram + " GB</dd></div>" +
    "<div><dt>CPU</dt><dd>" + p.cpu + "</dd></div>" +
    "<div><dt>Storage</dt><dd>" + p.disk + "</dd></div></dl>" +
    '<a class="btn btn-rgb" href="' + CONFIG.discord + '" target="_blank" rel="noopener">Order now</a>';
  grid.appendChild(el);
});

// RGB theme: one hue value drives the whole site
const root = document.documentElement;
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let hue = 265, last = performance.now();
function tick(now) {
  hue = (hue + (now - last) * 0.03) % 360; // full cycle in about 12 s
  last = now;
  root.style.setProperty("--h", hue.toFixed(1));
  requestAnimationFrame(tick);
}
if (!reduce) requestAnimationFrame(tick);
else root.style.setProperty("--h", "265");

document.getElementById("yr").textContent = new Date().getFullYear();
