const WHATSAPP_NO = "900000000000";

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

window.addEventListener("load", () => {
  setTimeout(() => {
    $("#loader").classList.add("done");
    document.body.classList.add("ready");
  }, 900);
});

const nav = $("#nav"), burger = $("#burger"), drawer = $("#drawer"), wa = $("#waFloat");
const toggleDrawer = open => {
  burger.classList.toggle("open", open);
  drawer.classList.toggle("open", open);
  document.body.classList.toggle("locked", open);
};
burger.addEventListener("click", () => toggleDrawer(!drawer.classList.contains("open")));
drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", () => toggleDrawer(false)));

const hero = $("#heroMedia");
const parallax = $$("[data-speed]");
let ticking = false;
const onScroll = () => {
  const y = window.scrollY;
  nav.classList.toggle("scrolled", y > 60);
  wa.classList.toggle("show", y > window.innerHeight * 0.6);
  if (y < window.innerHeight) hero.style.translate = `0 ${y * 0.25}px`;
  parallax.forEach(el => {
    const r = el.getBoundingClientRect();
    const off = (r.top + r.height / 2 - window.innerHeight / 2) * parseFloat(el.dataset.speed);
    el.style.translate = `0 ${off}px`;
  });
  ticking = false;
};
window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
onScroll();

const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
$$(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 0.08}s`;
  io.observe(el);
});

const today = new Date().toISOString().slice(0, 10);
const form = $("#bookingForm"), quick = $("#quickBook");
[form, quick].forEach(f => {
  f.giris.min = today;
  f.cikis.min = today;
  f.giris.addEventListener("change", () => {
    f.cikis.min = f.giris.value;
    if (f.cikis.value && f.cikis.value <= f.giris.value) f.cikis.value = "";
  });
});

quick.addEventListener("submit", e => {
  e.preventDefault();
  form.giris.value = quick.giris.value;
  form.cikis.min = quick.giris.value;
  form.cikis.value = quick.cikis.value;
  form.kisi.value = quick.kisi.value;
  $("#rezervasyon").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => form.ad.focus({ preventScroll: true }), 900);
});


const fmt = d => d.split("-").reverse().join(".");
form.addEventListener("submit", e => {
  e.preventDefault();
  const msg = $("#formMsg");
  const f = Object.fromEntries(new FormData(form));
  form.querySelectorAll(".field").forEach(el => el.classList.remove("err"));

  const missing = ["ad", "tel", "giris", "cikis"].filter(k => !f[k].trim());
  if (missing.length) {
    missing.forEach(k => form[k].closest(".field").classList.add("err"));
    msg.textContent = "Lütfen işaretli alanları doldurun.";
    return;
  }
  if (f.cikis <= f.giris) {
    form.cikis.closest(".field").classList.add("err");
    msg.textContent = "Çıkış tarihi giriş tarihinden sonra olmalı.";
    return;
  }
  const geceler = Math.round((new Date(f.cikis) - new Date(f.giris)) / 864e5);
  const text =
    `Merhaba, Maya Süit için rezervasyon talebim:\n\n` +
    `Ad Soyad: ${f.ad}\nTelefon: ${f.tel}\n` +
    `Giriş: ${fmt(f.giris)}  Çıkış: ${fmt(f.cikis)} (${geceler} gece)\n` +
    `Misafir: ${f.kisi}\nSüit sayısı: ${f.oda}` +
    (f.not.trim() ? `\nNot: ${f.not.trim()}` : "");
  msg.textContent = "WhatsApp açılıyor…";
  window.open(`https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(text)}`, "_blank");
});

const lb = $("#lightbox"), lbImg = $("#lbImg");
const closeLb = () => { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.classList.remove("locked"); };
$$(".tile, .zoom").forEach(t => t.addEventListener("click", () => {
  lbImg.src = t.dataset.full;
  lbImg.alt = t.querySelector("img").alt;
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
}));
$("#lbClose").addEventListener("click", closeLb);
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeLb(); toggleDrawer(false); } });

wa.href = `https://wa.me/${WHATSAPP_NO}`;
$("#yil").textContent = new Date().getFullYear();
