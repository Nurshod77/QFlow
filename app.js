let currentNum = 46;
const names = [
  "Alisher T.",
  "Nodira K.",
  "Bobur R.",
  "Malika U.",
  "Jasur A.",
  "Zulfiya M.",
  "Timur B.",
  "Sarvar N.",
  "Dilnoza Q.",
  "Hamza Y.",
  "Feruza I.",
  "Kamol D.",
];
const services = ["Kredit", "Depozit", "Karta", "Konsultatsiya", "To'lov"];
const colors = [
  "rgba(0,229,160,0.15)",
  "rgba(124,58,237,0.15)",
  "rgba(255,107,53,0.15)",
  "rgba(255,200,0,0.15)",
];
const textColors = ["var(--accent)", "#a78bfa", "var(--orange)", "#fbbf24"];
let queueData = [];
let selectedService = null;

// ─── Init Queue ───
function initQueue() {
  for (let i = 0; i < 12; i++) {
    queueData.push({
      num: `A-${47 + i}`,
      name: names[i % names.length],
      service: services[i % services.length],
      wait: (i + 1) * 3,
    });
  }
  renderQueue();
  renderProgress();
}

function renderQueue() {
  const list = document.getElementById("queueList");
  list.innerHTML = "";
  queueData.slice(0, 5).forEach((p, i) => {
    const div = document.createElement("div");
    div.className = "q-person" + (i === 0 ? " highlight" : "");
    const ci = i % colors.length;
    div.innerHTML = `
      <div class="q-avatar" style="background:${colors[ci]};color:${textColors[ci]}">${p.name[0]}${p.name.split(".")[0].slice(-1)}</div>
      <div class="q-person-info"><div class="q-person-num">${p.num}</div><div class="q-person-service">${p.name} · ${p.service}</div></div>
      <div class="q-wait">~${p.wait} min</div>`;
    list.appendChild(div);
  });
}

function renderProgress() {
  const prog = document.getElementById("queueProgress");
  prog.innerHTML = "";
  for (let i = 40; i <= 52; i++) {
    const slot = document.createElement("div");
    if (i < currentNum) {
      slot.className = "q-slot done";
      slot.textContent = "✓";
    } else if (i === currentNum) {
      slot.className = "q-slot active";
      slot.textContent = `A-${i}`;
    } else {
      slot.className = "q-slot waiting";
      slot.textContent = `A-${i}`;
    }
    prog.appendChild(slot);
  }
}

// ─── Call Next ───
function callNext() {
  if (queueData.length === 0) return;
  currentNum++;
  const btn = document.querySelector(".next-btn");
  btn.innerHTML = "⚡ Chaqirildi!";
  btn.style.background = "#a78bfa";
  btn.style.color = "#fff";
  setTimeout(() => {
    btn.innerHTML = "▶ Keyingini chaqir";
    btn.style.background = "var(--accent)";
    btn.style.color = "#000";
  }, 1500);
  document.getElementById("adminCurrent").textContent = `A-${currentNum}`;
  document.getElementById("nowServing").textContent = `A-${currentNum}`;
  const myNum = parseInt(
    document.getElementById("myTicket").textContent.split("-")[1],
  );
  const ahead = myNum - currentNum;
  if (ahead >= 0) {
    document.getElementById("peopleAhead").textContent = ahead;
    document.getElementById("waitMin").textContent = ahead * 3;
  }
  document.getElementById("totalQ").textContent = Math.max(
    0,
    12 - (currentNum - 46),
  );
  if (queueData.length > 0) queueData.shift();
  renderQueue();
  renderProgress();
  if (ahead <= 3 && ahead >= 0)
    setTimeout(
      () =>
        showNotifCustom(
          "🔔 Navbatingiz yaqin!",
          `A-52 — siz ${ahead}-chi navbatdasiz. Oynaga yaqinlashing!`,
        ),
      800,
    );
}

// ─── Modal ───
function openModal(id) {
  document.getElementById(id).classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeModal(id) {
  document.getElementById(id).classList.remove("open");
  document.body.style.overflow = "";
  selectedService = null;
  // reset selected items
  document.querySelectorAll(".modal-service-item").forEach((el) => {
    el.style.borderColor = "";
    el.style.background = "";
  });
}
// Close on overlay click
document.querySelectorAll(".modal-overlay").forEach((overlay) => {
  overlay.addEventListener("click", function (e) {
    if (e.target === this) closeModal(this.id);
  });
});

// ─── Service Select ───
function selectService(el, modalId) {
  const siblings = el.parentElement.querySelectorAll(".modal-service-item");
  siblings.forEach((s) => {
    s.style.borderColor = "";
    s.style.background = "";
  });
  el.style.borderColor = "rgba(0,229,160,0.4)";
  el.style.background = "rgba(0,229,160,0.06)";
  selectedService = el.querySelector(".modal-service-name").textContent;
}

// ─── Join Queue ───
function joinQueue(modalId, placeName) {
  closeModal(modalId);
  const ticket = `B-${Math.floor(Math.random() * 50) + 10}`;
  document.getElementById("qrTicketNum").textContent = ticket;

  // Show success toast
  const toast = document.getElementById("successToast");
  toast.textContent = `✅ ${placeName} — ${ticket} navbat olindi!`;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);

  // Show notif
  setTimeout(
    () =>
      showNotifCustom(
        "🎉 Navbat olindi!",
        `${ticket} raqamingiz tayyor. Vaqtida keling!`,
      ),
    600,
  );
}

// ─── QR Modal ───
function simulateScan() {
  closeModal("modalQR");
  const toast = document.getElementById("successToast");
  toast.textContent = "✅ QR muvaffaqiyatli skanerland! Marhamat kiring.";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
  setTimeout(
    () =>
      showNotifCustom(
        "📸 Check-in tasdiqlandi!",
        "Siz tizimga kirginingiz tasdiqlandi. 3-oynaga boring!",
      ),
    600,
  );
}

// ─── Notification ───
function showNotif() {
  showNotifCustom(
    "🔔 Navbatingiz yaqinlashdi!",
    "A-52 raqam — siz 3-chi navbatdasiz. Oynaga yaqinlashing!",
  );
}
let notifTimer = null;
function showNotifCustom(title, msg) {
  const popup = document.getElementById("notifPopup");
  document.getElementById("notifTitle").textContent = title;
  document.getElementById("notifMsg").textContent = msg;
  popup.classList.add("show");
  if (notifTimer) clearTimeout(notifTimer);
  notifTimer = setTimeout(() => popup.classList.remove("show"), 4000);
}

// ─── Stats Counter ───
function animateCount(el, target, suffix = "", duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
      return;
    }
    el.textContent = Math.floor(start) + suffix;
  }, 16);
}

// ─── AI Chart ───
function buildChart() {
  const heights = [45, 70, 85, 60, 90, 50, 30];
  const chart = document.getElementById("aiChart");
  chart.innerHTML = "";
  heights.forEach((h, i) => {
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.height = h + "%";
    bar.style.animationDelay = i * 0.08 + "s";
    chart.appendChild(bar);
  });
}

// ─── Voice ───
function playVoice() {
  const msgs = [
    "A-46 raqamli mijoz, 3-oynaga marhamat!",
    "Iltimos, pasportingizni tayyorlang.",
    "Keyingi mijoz: A-47!",
  ];
  const el = document.getElementById("voiceText");
  let i = parseInt(el.dataset.i || "0");
  el.textContent = "🔊 " + msgs[i];
  if (window.speechSynthesis) {
    const u = new SpeechSynthesisUtterance(msgs[i]);
    u.lang = "uz-UZ";
    window.speechSynthesis.speak(u);
  }
  el.dataset.i = (i + 1) % msgs.length;
}

// ─── Intersection Observer ───
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        animateCount(document.getElementById("s1"), 120, "+");
        animateCount(document.getElementById("s2"), 4500, "+");
        animateCount(document.getElementById("s3"), 73, "%");
        observer.disconnect();
      }
    });
  },
  { threshold: 0.5 },
);
observer.observe(document.querySelector(".stats"));

// ─── Init ───
initQueue();
buildChart();
setTimeout(showNotif, 3000);

// Close modals on Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape")
    document
      .querySelectorAll(".modal-overlay.open")
      .forEach((m) => closeModal(m.id));
});