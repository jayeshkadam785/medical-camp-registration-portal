// ---------- Camp Data ----------
const camps = [
  { id: "c1", name: "Rural Health & Wellness Camp", date: "2026-08-15", location: "Satara District, Maharashtra" },
  { id: "c2", name: "Free Eye Checkup Camp", date: "2026-08-22", location: "Karad Community Hall" },
  { id: "c3", name: "Diabetes Screening Camp", date: "2026-09-05", location: "KBPCOES Campus Ground" },
  { id: "c4", name: "Women's Health Awareness Camp", date: "2026-09-12", location: "Satara Municipal Grounds" }
];

// ---------- Navigation ----------
function goTo(target) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".nav-btn[data-target]").forEach(b => b.classList.remove("active"));
  document.getElementById(target).classList.add("active");
  const btn = document.querySelector(`.nav-btn[data-target="${target}"]`);
  if (btn) btn.classList.add("active");
}

document.querySelectorAll(".nav-btn[data-target]").forEach(btn => {
  btn.addEventListener("click", () => goTo(btn.dataset.target));
});

// ---------- Render Camp Cards ----------
function renderCamps() {
  const grid = document.getElementById("campGrid");
  grid.innerHTML = camps.map((c, i) => `
    <div class="camp-card">
      <span class="entry-no">ENTRY №${String(i + 1).padStart(3, "0")}</span>
      <h3>${c.name}</h3>
      <p>📅 ${formatDate(c.date)}</p>
      <p>📍 ${c.location}</p>
    </div>
  `).join("");
}

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

// ---------- Populate Camp Select ----------
function populateCampSelect() {
  const select = document.getElementById("campSelect");
  select.innerHTML = `<option value="" disabled selected>Choose a camp</option>` +
    camps.map(c => `<option value="${c.id}">${c.name} — ${formatDate(c.date)}</option>`).join("");
}

// ---------- Registration Form ----------
const regForm = document.getElementById("regForm");
const formError = document.getElementById("formError");
const confirmation = document.getElementById("confirmation");

regForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formError.textContent = "";

  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const campId = document.getElementById("campSelect").value;

  if (!name || !age || !contact || !campId) {
    formError.textContent = "Please fill in all required fields.";
    return;
  }
  if (!/^[0-9]{10}$/.test(contact)) {
    formError.textContent = "Please enter a valid 10-digit contact number.";
    return;
  }
  if (age < 1 || age > 120) {
    formError.textContent = "Please enter a valid age.";
    return;
  }

  const camp = camps.find(c => c.id === campId);
  const registration = {
    id: "reg_" + Date.now(),
    name, age, contact,
    campName: camp.name,
    campDate: camp.date,
    registeredAt: new Date().toISOString()
  };

  saveRegistration(registration);

  regForm.reset();
  confirmation.classList.remove("hidden");
  setCardSerial();
  setTimeout(() => confirmation.classList.add("hidden"), 5000);
});

// ---------- Data Storage (localStorage acts as our lightweight DB) ----------
function saveRegistration(reg) {
  const all = getRegistrations();
  all.push(reg);
  localStorage.setItem("campRegistrations", JSON.stringify(all));
}

function getRegistrations() {
  try {
    return JSON.parse(localStorage.getItem("campRegistrations")) || [];
  } catch {
    return [];
  }
}

// ---------- Card Serial Number ----------
function setCardSerial() {
  const el = document.getElementById("cardSerial");
  if (el) el.textContent = String(getRegistrations().length + 1).padStart(4, "0");
}

// ---------- Init ----------
renderCamps();
populateCampSelect();
setCardSerial();
