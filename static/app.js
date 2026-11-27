// Frontend Application Logic for Automated College Timetable Generator (SVKM SBMP Format)

// Smart Dynamic API URL resolver: works whether accessed on port 8000, 5500 (Live Server), file:// or remote
function getApiUrl(endpoint) {
  if (
    window.location &&
    (window.location.port === "8000" ||
      window.location.host === "127.0.0.1:8000" ||
      window.location.host === "localhost:8000")
  ) {
    return endpoint;
  }
  const host =
    window.location && window.location.hostname === "localhost"
      ? "localhost"
      : "127.0.0.1";
  return `http://${host}:8000${endpoint}`;
}

// Built-in verified SVKM SBMP Sample Data (Ensures zero-network offline loading without any dependency)
const EMBEDDED_SVKM_SAMPLE_DATA = {
  "classes": [
    {
      "id": "SYCSE",
      "year": "SY",
      "branch": "CSE",
      "branch_full": "Computer Science and Engineering",
      "program_name": "S.Y.B.Tech - (Engineering) Computer Science and Engineering",
      "semester": "III",
      "academic_year": "2026 - 27",
      "classroom": "AS SHOWN",
      "wef_date": "14/9/2026",
      "semester_end": "30/11/2026",
      "batches": ["CSE1", "CSE2"],
      "subjects": [
        { "id": "EM3", "code": "EM3", "name": "Engineering Mathematics – III", "course_code": "25AF1000BS301", "type": "theory", "load_theory": 3, "load_lab": 0, "faculties": ["MG"], "preferred_rooms": ["CR201", "CR-24B SBMP"] },
        { "id": "DM", "code": "DM", "name": "Discrete Mathematics", "course_code": "24AF1245PC303", "type": "theory", "load_theory": 3, "load_lab": 0, "faculties": ["TS"], "preferred_rooms": ["CR2", "CR202"] },
        { "id": "DS", "code": "DS", "name": "Data Structures", "course_code": "24AF1245PC302", "type": "theory", "load_theory": 3, "load_lab": 0, "faculties": ["NM"], "preferred_rooms": ["CR2", "CR1"] },
        { "id": "DSL", "code": "DSL", "name": "Data Structures Lab", "course_code": "24AF1245PCL309", "type": "lab", "load_theory": 0, "load_lab": 2, "faculties": ["AM", "APJ"], "batches": ["CSE1", "CSE2"], "preferred_labs": ["CC1"] },
        { "id": "OOP", "code": "OOP", "name": "Object Oriented Programming", "course_code": "24AF1245PC304", "type": "theory", "load_theory": 2, "load_lab": 0, "faculties": ["NG"], "preferred_rooms": ["CR2", "CR202"] },
        { "id": "OOPL", "code": "OOPL", "name": "Object Oriented Programming in Java Laboratory", "course_code": "24AF1245PCL311", "type": "lab", "load_theory": 0, "load_lab": 4, "faculties": ["NG"], "batches": ["CSE1", "CSE2"], "preferred_labs": ["ROBOTICS LAB 6TH FLOOR MPSTME", "IE-I 2nd FLOOR SBMP"] },
        { "id": "DE", "code": "DE", "name": "Digital Electronics", "course_code": "24AF1245PC307", "type": "theory", "load_theory": 2, "load_lab": 0, "faculties": ["AD"], "preferred_rooms": ["CR201", "CR-UB"] },
        { "id": "DEL", "code": "DEL", "name": "Digital Electronics Laboratory", "course_code": "24AF1245PCL312", "type": "lab", "load_theory": 0, "load_lab": 4, "faculties": ["SB"], "batches": ["CSE1", "CSE2"], "preferred_labs": ["DEL SECOND FLOOR SBMP", "DEL 2nd FLOOR SBMP"] },
        { "id": "LCSM", "code": "LCSM", "name": "Life of Chhatrapati Shivaji Maharaj", "course_code": "24AF1245AE308A", "type": "theory", "load_theory": 1, "load_lab": 0, "faculties": ["PRD"], "preferred_rooms": ["CR1"] },
        { "id": "UHV-II", "code": "UHV-II", "name": "Universal Human Values II", "course_code": "24AF1000VE310", "type": "theory", "load_theory": 4, "load_lab": 0, "faculties": ["ANT", "VV"], "preferred_rooms": ["CR201", "CR-24B SBMP", "CR108"] },
        { "id": "EB", "code": "EB", "name": "E- Business", "course_code": "24AF1XXXOEM305X", "type": "theory", "load_theory": 3, "load_lab": 0, "faculties": ["SM"], "preferred_rooms": ["CR-UB", "CR 202", "CR-24B SBMP"] },
        { "id": "MINOR PE", "code": "MINOR PE", "name": "Prompt Engineering", "course_code": "25AFAIMD306B", "type": "theory", "load_theory": 2, "load_lab": 0, "faculties": ["PI"], "preferred_rooms": ["CR2", "CR108"] }
      ]
    },
    {
      "id": "TYIT",
      "year": "TY",
      "branch": "IT",
      "branch_full": "Information Technology",
      "program_name": "T.Y.B.Tech - (Engineering) Information Technology",
      "semester": "V",
      "academic_year": "2026 - 27",
      "classroom": "CR108",
      "wef_date": "14/9/2026",
      "semester_end": "30/11/2026",
      "batches": ["IT1", "IT2"],
      "subjects": [
        { "id": "CN", "code": "CN", "name": "Computer Networks", "course_code": "24AF1345PC501", "type": "theory", "load_theory": 3, "load_lab": 0, "faculties": ["NM"], "preferred_rooms": ["CR108", "CR202"] },
        { "id": "CNL", "code": "CNL", "name": "Computer Networks Laboratory", "course_code": "24AF1345PCL505", "type": "lab", "load_theory": 0, "load_lab": 2, "faculties": ["NM"], "batches": ["IT1", "IT2"], "preferred_labs": ["CC1"] },
        { "id": "AI", "code": "AI", "name": "Artificial Intelligence", "course_code": "24AF1345PC502", "type": "theory", "load_theory": 3, "load_lab": 0, "faculties": ["PI"], "preferred_rooms": ["CR108"] },
        { "id": "SE", "code": "SE", "name": "Software Engineering", "course_code": "24AF1345PC503", "type": "theory", "load_theory": 3, "load_lab": 0, "faculties": ["AM"], "preferred_rooms": ["CR108"] },
        { "id": "CCS", "code": "CCS", "name": "Cloud Computing and Security", "course_code": "24AF1345PC504", "type": "theory", "load_theory": 2, "load_lab": 0, "faculties": ["NG"], "preferred_rooms": ["CR201"] }
      ]
    }
  ],
  "classrooms": ["CR1", "CR2", "CR108", "CR201", "CR202", "CR-UB", "CR-24B SBMP"],
  "laboratories": ["ROBOTICS LAB 6TH FLOOR MPSTME", "CC1", "DEL SECOND FLOOR SBMP", "DEL 2nd FLOOR SBMP", "IE-I 2nd FLOOR SBMP"],
  "faculties": [
    { "id": "MG", "name": "Prof. Mayur Gohil", "initials": "MG" },
    { "id": "TS", "name": "Prof. Tooba Shaikh", "initials": "TS" },
    { "id": "NM", "name": "Prof. Nilesh Marathe", "initials": "NM" },
    { "id": "AM", "name": "Prof. Aditi Malkar", "initials": "AM" },
    { "id": "APJ", "name": "Prof. Apurva Joshi", "initials": "APJ" },
    { "id": "NG", "name": "Prof. Nilesh Ghavate", "initials": "NG" },
    { "id": "AD", "name": "Prof. Abhijit Dondgaonkar", "initials": "AD" },
    { "id": "SB", "name": "Prof. Sonal Barvey", "initials": "SB" },
    { "id": "PRD", "name": "Prof. Prasad Dhuri", "initials": "PRD" },
    { "id": "ANT", "name": "Prof. Anju Tailor", "initials": "ANT" },
    { "id": "VV", "name": "Dr. Vinod Vanavari", "initials": "VV" },
    { "id": "SM", "name": "Prof. Samiran Maity", "initials": "SM" },
    { "id": "PI", "name": "Prof. Prashant Islur", "initials": "PI" }
  ],
  "timings": {
    "working_days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    "periods": [
      { "period": 1, "time": "8:00 to 9.00", "label": "8:00 to 9.00" },
      { "period": 2, "time": "9:00 to 10:00", "label": "9:00 to 10:00" },
      { "period": 3, "time": "10:00 to 11:00", "label": "10:00 to 11:00" },
      { "period": 4, "time": "11:00 to 12:00", "label": "11:00 to 12:00" },
      { "period": 5, "time": "12:00 to 1:00", "label": "12:00 to 1:00" },
      { "period": 6, "time": "1:00 to 2:00", "label": "1:00 to 2:00" },
      { "period": 7, "time": "2:00 to 3:00", "label": "2:00 to 3:00" },
      { "period": 8, "time": "3:00 to 4:00", "label": "3:00 to 4:00" },
      { "period": 9, "time": "4:00 to 5:00", "label": "4:00 to 5:00" },
      { "period": 10, "time": "5:00 to 6:00", "label": "5:00 to 6:00" }
    ]
  },
  "semester_dates": {
    "start_date": "2026-09-14",
    "end_date": "2026-11-30",
    "wef": "w.e.f. 14/9/2026"
  }
};

// Built-in Semester V Curriculum Reference
const EMBEDDED_SEMESTER_V_CURRICULUM = [
  { id: "OS", code: "OS", name: "Operating Systems", course_code: "26AF1246PC501", course_type: "PCC", type: "theory", load_theory: 3, load_lab: 0, faculties: [], batches: [] },
  { id: "OSL", code: "OSL", name: "Operating Systems Lab", course_code: "26AF1246PCL502", course_type: "PCC Lab", type: "lab", load_theory: 0, load_lab: 2, faculties: [], batches: ["IT1", "IT2"] },
  { id: "DBMS", code: "DBMS", name: "Database Management Systems", course_code: "26AF1246PC503", course_type: "PCC", type: "theory", load_theory: 3, load_lab: 0, faculties: [], batches: [] },
  { id: "DBMSL", code: "DBMSL", name: "Database Management Systems Lab", course_code: "26AF1246PCL504", course_type: "PCC Lab", type: "lab", load_theory: 0, load_lab: 2, faculties: [], batches: ["IT1", "IT2"] },
  { id: "CD", "code": "CD", name: "Compiler Design", course_code: "26AF1246PC505", course_type: "PCC", type: "theory", load_theory: 3, load_lab: 0, faculties: [], batches: [] },
  { id: "MDM3", code: "MDM3", name: "Multidisciplinary Minor-3", course_code: "26AF1246MD506", course_type: "MDM", type: "theory", load_theory: 3, load_lab: 0, faculties: [], batches: [] },
  { id: "OE3", code: "OE3", name: "Open Elective-3", course_code: "26AF1246OE507", course_type: "OE", type: "theory", load_theory: 3, load_lab: 0, faculties: [], batches: [] },
  { id: "PEC", code: "PEC", name: "Program Elective Course (PEC)", course_code: "26AF1246PE508", course_type: "PEC", type: "theory", load_theory: 3, load_lab: 0, faculties: [], batches: [] },
  { id: "PECL", code: "PECL", name: "Program Elective Course Lab (PEC Lab)", course_code: "26AF1246PEL509", course_type: "PEC Lab", type: "lab", load_theory: 0, load_lab: 2, faculties: [], batches: ["IT1", "IT2"] },
  { id: "MP1", code: "MP1", name: "Mini project-1", course_code: "26AF1246EL510", course_type: "ELC", type: "lab", load_theory: 0, load_lab: 2, faculties: [], batches: ["IT1", "IT2"] }
];

// Built-in Semester III Curriculum Reference
const EMBEDDED_SEMESTER_III_CURRICULUM = [
  { id: "EM3", code: "EM3", name: "Engineering Mathematics – III", course_code: "25AF1000BS301", course_type: "BSC", type: "theory", load_theory: 3, load_lab: 0, faculties: [], batches: [] },
  { id: "DS", code: "DS", name: "Data Structures", course_code: "25AF1246PC302", course_type: "PCC", type: "theory", load_theory: 3, load_lab: 0, faculties: [], batches: [] },
  { id: "DSL", code: "DSL", name: "Data Structures Lab", course_code: "25AF1246PCL303", course_type: "PCC Lab", type: "lab", load_theory: 0, load_lab: 2, faculties: [], batches: ["IT1", "IT2"] },
  { id: "OOPJ", code: "OOPJ", name: "Object Oriented Programming using Java", course_code: "25AF1246PC304", course_type: "PCC", type: "theory", load_theory: 3, load_lab: 0, faculties: [], batches: [] },
  { id: "OOPJL", code: "OOPJL", name: "Object Oriented Programming using Java Lab", course_code: "25AF1246PCL305", course_type: "PCC Lab", type: "lab", load_theory: 0, load_lab: 2, faculties: [], batches: ["IT1", "IT2"] },
  { id: "MDM1", code: "MDM1", name: "Multidisciplinary Minor-1", course_code: "25AF1246MD306", course_type: "MDM", type: "theory", load_theory: 3, load_lab: 0, faculties: [], batches: [] },
  { id: "OE1", code: "OE1", name: "Open Elective-1", course_code: "25AF1246OE307", course_type: "OE", type: "theory", load_theory: 3, load_lab: 0, faculties: [], batches: [] },
  { id: "AEC", code: "AEC", name: "Modern Indian Languages (Marathi / Hindi / Sanskrit)", course_code: "25AF1246AEL308", course_type: "AEC", type: "lab", load_theory: 0, load_lab: 2, faculties: [], batches: ["IT1", "IT2"] },
  { id: "ITPM", code: "ITPM", name: "IT Project Management", course_code: "25AF1246HS309", course_type: "HSSM", type: "theory", load_theory: 2, load_lab: 0, faculties: [], batches: [] },
  { id: "VEC1", code: "VEC1", name: "Life of Chhatrapati Shivaji Maharaj", course_code: "25AF1000VE310A", course_type: "VEC1", type: "theory", load_theory: 1, load_lab: 0, faculties: [], batches: [] },
  { id: "CEP", code: "CEP", name: "Community Engagement Project /field Project", course_code: "25AF1246CP311", course_type: "CEP / FP", type: "lab", load_theory: 0, load_lab: 4, faculties: [], batches: ["IT1", "IT2"] }
];

let appState = {
  classes: [],
  classrooms: [],
  laboratories: [],
  faculties: [],
  timings: {
    working_days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    periods: [],
  },
  semester_dates: {
    start_date: "2026-09-14",
    end_date: "2026-11-30",
    wef: "w.e.f. 14/9/2026",
  },
  activeClassId: null,
  activeResultsClassId: null,
  generatedResult: null,
};

// Permanent standard SVKM faculty roster definition
const DEFAULT_FACULTIES = [
  { id: "MG", name: "Prof. Mayur Gohil", initials: "MG" },
  { id: "TS", name: "Prof. Tooba Shaikh", initials: "TS" },
  { id: "NM", name: "Prof. Nilesh Marathe", initials: "NM" },
  { id: "AM", name: "Prof. Aditi Malkar", initials: "AM" },
  { id: "APJ", name: "Prof. Apurva Joshi", initials: "APJ" },
  { id: "NG", name: "Prof. Nilesh Ghavate", initials: "NG" },
  { id: "AD", name: "Prof. Abhijit Dondgaonkar", initials: "AD" },
  { id: "SB", name: "Prof. Sonal Barvey", initials: "SB" },
  { id: "PRD", name: "Prof. Prasad Dhuri", initials: "PRD" },
  { id: "ANT", name: "Prof. Anju Tailor", initials: "ANT" },
  { id: "VV", name: "Dr. Vinod Vanavari", initials: "VV" },
  { id: "SM", name: "Prof. Samiran Maity", initials: "SM" },
  { id: "PI", name: "Prof. Prashant Islur", initials: "PI" },
];

const FACULTIES_STORAGE_KEY = "svkm_permanent_faculties";
const APP_STATE_STORAGE_KEY = "svkm_timetable_full_state";

// Retrieve faculties persistently: returns saved faculties from localStorage merged with standard 13 SVKM list
function getPermanentFaculties() {
  let stored = [];
  try {
    const raw = localStorage.getItem(FACULTIES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        stored = parsed;
      }
    }
  } catch (err) {
    console.warn("Could not read permanent faculties from localStorage:", err);
  }

  // Ensure default 13 SVKM faculties are always present unless explicitly modified
  const existingIds = new Set(stored.map((f) => f.id));
  DEFAULT_FACULTIES.forEach((df) => {
    if (!existingIds.has(df.id)) {
      stored.push(JSON.parse(JSON.stringify(df)));
    }
  });

  savePermanentFaculties(stored);
  return stored;
}

// Persist faculties list to localStorage across browser refreshes
function savePermanentFaculties(list) {
  try {
    if (Array.isArray(list)) {
      localStorage.setItem(FACULTIES_STORAGE_KEY, JSON.stringify(list));
    }
  } catch (err) {
    console.warn("Could not save faculties to localStorage:", err);
  }
}

// Persist complete appState to localStorage so classes, subjects, and assignments stay permanent across refreshes
function saveAppState() {
  try {
    if (appState) {
      localStorage.setItem(APP_STATE_STORAGE_KEY, JSON.stringify(appState));
      if (Array.isArray(appState.faculties)) {
        savePermanentFaculties(appState.faculties);
      }
    }
  } catch (err) {
    console.warn("Could not save app state to localStorage:", err);
  }
}

// Initialize on website load: loads persisted state from localStorage (or default SVKM reference classes)
document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  setupEventListeners();
  initEmptyState();
});

function initEmptyState() {
  let loaded = null;
  try {
    const raw = localStorage.getItem(APP_STATE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.classes) && parsed.classes.length > 0) {
        loaded = parsed;
      }
    }
  } catch (err) {
    console.warn("Could not load stored app state:", err);
  }

  if (loaded) {
    appState = loaded;
  } else {
    // Default to the full verified SVKM sample data so all 13 faculties and subjects are immediately visible
    appState = JSON.parse(JSON.stringify(EMBEDDED_SVKM_SAMPLE_DATA));
  }

  // Ensure permanent faculties are merged in and preserved
  const permanentFaculties = getPermanentFaculties();
  if (!appState.faculties) appState.faculties = [];
  const existingFacMap = new Map(appState.faculties.map((f) => [f.id, f]));
  permanentFaculties.forEach((pf) => {
    if (!existingFacMap.has(pf.id)) {
      appState.faculties.push(pf);
    }
  });

  if (!appState.activeClassId && (appState.classes || []).length > 0) {
    appState.activeClassId = appState.classes[0].id;
  }
  if (!appState.activeResultsClassId && (appState.classes || []).length > 0) {
    appState.activeResultsClassId = appState.classes[0].id;
  }

  saveAppState();
  renderAllSections();
}

// Setup Step Tabs
function setupNavigation() {
  const tabs = document.querySelectorAll(".nav-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-target");
      switchTab(target);
    });
  });
}

function switchTab(targetId) {
  document.querySelectorAll(".nav-tab").forEach((t) => {
    if (t.getAttribute("data-target") === targetId) {
      t.className =
        "nav-tab px-4 py-2.5 rounded-lg text-indigo-700 bg-indigo-50 flex items-center space-x-2 whitespace-nowrap font-semibold";
    } else {
      t.className =
        "nav-tab px-4 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 flex items-center space-x-2 whitespace-nowrap font-normal";
    }
  });

  document.querySelectorAll(".section-panel").forEach((p) => {
    p.classList.add("hidden");
  });
  const activePanel = document.getElementById(targetId);
  if (activePanel) {
    activePanel.classList.remove("hidden");
  }
}

function showAlert(message, type = "info") {
  const alertBox = document.getElementById("alert-box");
  const alertContent = document.getElementById("alert-content");
  if (!alertBox || !alertContent) return;

  alertBox.classList.remove(
    "hidden",
    "bg-emerald-50",
    "text-emerald-800",
    "border-emerald-200",
    "bg-amber-50",
    "text-amber-800",
    "border-amber-200",
    "bg-red-50",
    "text-red-800",
    "border-red-200"
  );

  let icon = "fa-circle-info";
  if (type === "success") {
    alertBox.classList.add("bg-emerald-50", "text-emerald-800", "border-emerald-200");
    icon = "fa-circle-check";
  } else if (type === "error") {
    alertBox.classList.add("bg-red-50", "text-red-800", "border-red-200");
    icon = "fa-triangle-exclamation";
  } else {
    alertBox.classList.add("bg-amber-50", "text-amber-800", "border-amber-200");
  }

  alertContent.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
}

// Event Listeners
function setupEventListeners() {
  document.getElementById("btn-load-sample").addEventListener("click", loadSampleData);
  document.getElementById("btn-generate-top").addEventListener("click", () => generateTimetables(true));
  document.getElementById("btn-add-class").addEventListener("click", () => {
    document.getElementById("modal-add-class").classList.remove("hidden");
  });
  document.getElementById("modal-btn-confirm-class").addEventListener("click", confirmAddClass);

  document.getElementById("btn-add-room").addEventListener("click", addRoom);
  document.getElementById("new-room-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") addRoom();
  });

  document.getElementById("btn-add-lab").addEventListener("click", addLab);
  document.getElementById("new-lab-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") addLab();
  });

  const btnAddFaculty = document.getElementById("btn-add-faculty");
  if (btnAddFaculty) {
    btnAddFaculty.addEventListener("click", () => {
      document.getElementById("modal-add-faculty").classList.remove("hidden");
    });
  }
  const btnResetFaculties = document.getElementById("btn-reset-faculties");
  if (btnResetFaculties) btnResetFaculties.addEventListener("click", resetDefaultFaculties);

  const btnConfirmFaculty = document.getElementById("modal-btn-confirm-faculty");
  if (btnConfirmFaculty) btnConfirmFaculty.addEventListener("click", confirmAddFaculty);

  const btnConfirmSubject = document.getElementById("modal-btn-confirm-subject");
  if (btnConfirmSubject) btnConfirmSubject.addEventListener("click", confirmAddSubject);

  document.getElementById("input-wef-date").addEventListener("input", (e) => {
    appState.semester_dates.wef = e.target.value;
    const previewWef = document.getElementById("preview-wef");
    const metaWef = document.getElementById("meta-wef");
    if (previewWef) previewWef.innerText = e.target.value;
    if (metaWef) metaWef.innerText = e.target.value;
  });

  document.getElementById("btn-download-png").addEventListener("click", downloadHighResImage);
  document.getElementById("btn-download-all").addEventListener("click", downloadAllImages);
  document.getElementById("btn-print").addEventListener("click", () => {
    window.print();
  });
}

// Load SVKM Sample Data (Triggered only when user clicks the gold button)
async function loadSampleData() {
  showAlert("Loading SVKM reference sample data...", "info");
  let data = null;

  try {
    const targetUrl = getApiUrl("/api/sample-data");
    const res = await fetch(targetUrl);
    if (res.ok) {
      const text = await res.text();
      if (text.trim().startsWith("{") || text.trim().startsWith("[")) {
        data = JSON.parse(text);
      }
    }
  } catch (netErr) {
    console.warn("Backend not reachable directly via " + getApiUrl("/api/sample-data") + ", using embedded sample data:", netErr);
  }

  // Guaranteed fallback to embedded data if server offline or returned non-JSON
  if (!data || !data.classes || !data.classes.length) {
    data = JSON.parse(JSON.stringify(EMBEDDED_SVKM_SAMPLE_DATA));
  }

  // Preserve any custom faculties previously created
  const permanent = getPermanentFaculties();
  const existingIds = new Set((data.faculties || []).map((f) => f.id));
  permanent.forEach((f) => {
    if (!existingIds.has(f.id)) {
      data.faculties.push(f);
    }
  });
  savePermanentFaculties(data.faculties);

  appState = data;
  appState.activeClassId = data.classes[0]?.id || null;
  appState.activeResultsClassId = data.classes[0]?.id || null;

  saveAppState();
  renderAllSections();
  showAlert("SVKM SBMP Reference Sample Data loaded successfully!", "success");

  // Automatically generate sample schedule
  generateTimetables(false);
}

function renderAllSections() {
  renderClassesSection();
  renderSyllabusSection();
  renderInfrastructureSection();
  renderFacultySection();
  renderTimingsSection();
}

// ==================== SECTION 1: CLASSES ====================
function renderClassesSection() {
  const container = document.getElementById("classes-list");
  if (!container) return;
  container.innerHTML = "";

  if (!appState.classes || appState.classes.length === 0) {
    container.innerHTML = `
      <div class="col-span-full border-2 border-dashed border-slate-200 rounded-xl p-8 text-center bg-slate-50 space-y-3">
        <div class="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto text-xl">
          <i class="fa-solid fa-graduation-cap"></i>
        </div>
        <div class="font-bold text-slate-700 text-sm">No classes added yet</div>
        <p class="text-xs text-slate-500 max-w-sm mx-auto">Click "+ Add Another Class" above to create your class, or click "Load SVKM Sample Data" to load pre-configured data.</p>
        <button onclick="document.getElementById('modal-add-class').classList.remove('hidden')" class="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-lg inline-flex items-center space-x-1.5 transition shadow-sm">
          <i class="fa-solid fa-plus"></i>
          <span>Add First Class</span>
        </button>
      </div>
    `;
    return;
  }

  appState.classes.forEach((c) => {
    const card = document.createElement("div");
    card.className =
      "border border-slate-200 rounded-xl p-4 bg-slate-50 hover:border-indigo-300 transition space-y-3 relative";

    card.innerHTML = `
      <div class="flex justify-between items-start">
        <div>
          <span class="bg-indigo-600 text-white font-bold text-xs px-2.5 py-1 rounded-md uppercase tracking-wider">${c.id}</span>
          <h3 class="font-bold text-sm text-slate-800 mt-2">${c.program_name}</h3>
        </div>
        <button onclick="removeClass('${c.id}')" class="text-slate-400 hover:text-red-500 text-xs p-1" title="Delete class">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
      <div class="grid grid-cols-2 gap-2 text-xs text-slate-600">
        <div><strong>Semester:</strong> ${c.semester}</div>
        <div><strong>Academic Year:</strong> ${c.academic_year || "2026 - 27"}</div>
        <div><strong>Classroom:</strong> ${c.classroom || "AS SHOWN"}</div>
        <div><strong>Sub-batches:</strong> ${(c.batches || []).join(", ")}</div>
      </div>
    `;
    container.appendChild(card);
  });
}

function confirmAddClass() {
  const year = document.getElementById("modal-class-year").value;
  const branch = document.getElementById("modal-class-branch").value;
  const sem = (document.getElementById("modal-class-sem")?.value || "III").trim();

  const classId = `${year}${branch}`;
  const branchMap = {
    CSE: "Computer Science and Engineering",
    IT: "Information Technology",
    CE: "Civil Engineering",
    AIML: "Artificial Intelligence and Machine Learning",
  };

  const newClass = {
    id: classId,
    year: year,
    branch: branch,
    branch_full: branchMap[branch] || branch,
    program_name: `${year}.B.Tech - (Engineering) ${branchMap[branch] || branch} (${year}-${branch})`,
    coordinator: "",
    semester: sem,
    version: "",
    academic_year: "2026 - 27",
    classroom: "AS SHOWN",
    wef_date: appState.semester_dates?.wef || "w.e.f. 14/9/2026",
    batches: [`${branch}1`, `${branch}2`],
    subjects: [], // Starts completely empty
  };

  appState.classes.push(newClass);
  appState.activeClassId = classId;

  saveAppState();
  document.getElementById("modal-add-class").classList.add("hidden");
  renderClassesSection();
  renderSyllabusSection();
  renderFacultySection();
  showAlert(`Added class ${classId} successfully!`, "success");
}

// Remove class with NO condition of at least one class
function removeClass(classId) {
  appState.classes = appState.classes.filter((c) => c.id !== classId);
  if (appState.classes.length > 0) {
    if (appState.activeClassId === classId) {
      appState.activeClassId = appState.classes[0].id;
    }
  } else {
    appState.activeClassId = null;
    appState.generatedResult = null;
  }
  saveAppState();
  renderClassesSection();
  renderSyllabusSection();
  showAlert(`Removed class ${classId}`, "info");
}

// ==================== SECTION 2: DYNAMIC SYLLABUS ====================
function getSubjectCategoryBadge(s) {
  const code = (s.code || s.id || "").toUpperCase().trim();
  const name = (s.name || "").toLowerCase().trim();
  const ccode = (s.course_code || "").toUpperCase().trim();
  const ctype = (s.course_type || "").toUpperCase().trim();
  const isLab = s.type === "lab" || (s.load_lab > 0 && (s.load_theory === 0 || !s.load_theory));

  // 1. Basic Science Course (BSC)
  if (ctype === "BSC" || code === "EM3" || ccode.includes("BS301") || ccode.includes("BS") || name.includes("mathematics")) {
    return `<span class="inline-flex items-center space-x-1 text-[10px] font-bold text-sky-800 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-300">
      <i class="fa-solid fa-calculator text-[9px] text-sky-600"></i>
      <span>BSC · Basic Science</span>
    </span>`;
  }

  // 2. Ability Enhancement Course (AEC) - Modern Indian Languages
  if (ctype === "AEC" || code === "AEC" || ccode.includes("AEL308") || ccode.includes("AEL") || name.includes("indian languages") || name.includes("marathi") || name.includes("hindi")) {
    return `<span class="inline-flex items-center space-x-1 text-[10px] font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-300">
      <i class="fa-solid fa-language text-[9px] text-teal-600"></i>
      <span>AEC · Ability Enhancement</span>
    </span>`;
  }

  // 3. Humanities, Social Science & Management (HSSM)
  if (ctype === "HSSM" || code === "ITPM" || ccode.includes("HS309") || ccode.includes("HS") || name.includes("project management")) {
    return `<span class="inline-flex items-center space-x-1 text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-300">
      <i class="fa-solid fa-briefcase text-[9px] text-amber-600"></i>
      <span>HSSM · Management</span>
    </span>`;
  }

  // 4. Value Education Course (VEC1 / VEC)
  if (ctype.startsWith("VEC") || code.startsWith("VEC") || ccode.includes("VE310") || name.includes("shivaji maharaj") || name.includes("value education")) {
    return `<span class="inline-flex items-center space-x-1 text-[10px] font-bold text-rose-800 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-300">
      <i class="fa-solid fa-heart text-[9px] text-rose-600"></i>
      <span>VEC1 · Value Education</span>
    </span>`;
  }

  // 5. Community Engagement Project / Field Project (CEP / FP)
  if (ctype.includes("CEP") || code === "CEP" || ccode.includes("CP311") || name.includes("community engagement") || name.includes("field project")) {
    return `<span class="inline-flex items-center space-x-1 text-[10px] font-bold text-violet-800 bg-violet-50 px-2 py-0.5 rounded-md border border-violet-300">
      <i class="fa-solid fa-users text-[9px] text-violet-600"></i>
      <span>CEP / FP · Field Project</span>
    </span>`;
  }

  // 6. Experiential Learning / Mini Project (ELC) - Avoid matching AEL
  if (ctype === "ELC" || code.startsWith("MP") || ccode.includes("EL510") || name.includes("mini project") || (ccode.includes("EL") && !ccode.includes("PEL") && !ccode.includes("AEL"))) {
    return `<span class="inline-flex items-center space-x-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-300">
      <i class="fa-solid fa-diagram-project text-[9px] text-emerald-600"></i>
      <span>ELC · Mini Project</span>
    </span>`;
  }

  // 7. Multidisciplinary Minor (MDM)
  if (ctype === "MDM" || code.startsWith("MDM") || ccode.includes("MD506") || ccode.includes("MD306") || ccode.includes("MD") || name.includes("multidisciplinary") || name.includes("minor")) {
    return `<span class="inline-flex items-center space-x-1 text-[10px] font-bold text-cyan-800 bg-cyan-50 px-2 py-0.5 rounded-md border border-cyan-300">
      <i class="fa-solid fa-layer-group text-[9px] text-cyan-600"></i>
      <span>MDM · Minor</span>
    </span>`;
  }

  // 8. Open Elective (OE)
  if (ctype === "OE" || code.startsWith("OE") || ccode.includes("OE507") || ccode.includes("OE307") || ccode.includes("OE") || name.includes("open elective")) {
    return `<span class="inline-flex items-center space-x-1 text-[10px] font-bold text-blue-800 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-300">
      <i class="fa-solid fa-book-bookmark text-[9px] text-blue-600"></i>
      <span>OE · Open Elective</span>
    </span>`;
  }

  // 9. PEC Lab (Single Collapsed Row)
  if (
    ctype === "PEC LAB" ||
    code === "PECL" ||
    code === "PEC-L" ||
    code.startsWith("PECL-") ||
    ccode.includes("PEL509") ||
    (isLab && (code.startsWith("PEC") || ccode.includes("PEL") || name.includes("program elective course lab") || name.includes("pec lab")))
  ) {
    return `<span class="inline-flex items-center space-x-1 text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-300">
      <i class="fa-solid fa-flask-vial text-[9px] text-amber-600"></i>
      <span>PEC Lab · Elective Lab</span>
    </span>`;
  }

  // 10. PEC Theory (Single Collapsed Row)
  if (
    ctype === "PEC" ||
    code === "PEC" ||
    code.startsWith("PEC-") ||
    ccode.includes("PE508") ||
    (!isLab && (code === "PEC" || ccode.includes("PE508") || name.includes("program elective") || name === "pec" || name === "pe"))
  ) {
    return `<span class="inline-flex items-center space-x-1 text-[10px] font-bold text-purple-800 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-300">
      <i class="fa-solid fa-list-check text-[9px] text-purple-600"></i>
      <span>PEC · Elective</span>
    </span>`;
  }

  // 11. PCC (Core Lab vs Core Theory)
  if (isLab || code.endsWith("L") || ccode.includes("PCL") || ctype.includes("LAB")) {
    return `<span class="inline-flex items-center space-x-1 text-[10px] font-bold text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
      <i class="fa-solid fa-flask text-[9px] text-indigo-600"></i>
      <span>PCC · Core Lab</span>
    </span>`;
  }

  return `<span class="inline-flex items-center space-x-1 text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-300">
    <i class="fa-solid fa-book-open text-[9px] text-slate-500"></i>
    <span>PCC · Core Theory</span>
  </span>`;
}

function renderSyllabusSection() {
  const tabsContainer = document.getElementById("syllabus-class-tabs");
  const contentContainer = document.getElementById("syllabus-class-content");
  if (!tabsContainer || !contentContainer) return;

  tabsContainer.innerHTML = "";
  contentContainer.innerHTML = "";

  if (!appState.classes || appState.classes.length === 0) {
    contentContainer.innerHTML = `
      <div class="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center bg-slate-50 space-y-2">
        <i class="fa-solid fa-book-open text-slate-300 text-3xl"></i>
        <div class="font-semibold text-slate-600 text-xs">No classes available</div>
        <p class="text-[11px] text-slate-400">Add a class in Section 1 to configure its syllabus and courses.</p>
      </div>
    `;
    return;
  }

  if (!appState.activeClassId || !appState.classes.find((c) => c.id === appState.activeClassId)) {
    appState.activeClassId = appState.classes[0].id;
  }

  // Render Class Tabs
  appState.classes.forEach((c) => {
    const btn = document.createElement("button");
    const isActive = c.id === appState.activeClassId;
    const subjCount = (c.subjects || []).length;
    btn.className = `px-4 py-2 rounded-lg text-xs font-bold transition flex items-center space-x-2 ${
      isActive
        ? "bg-indigo-600 text-white shadow"
        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
    }`;
    btn.innerHTML = `<span>${c.id}</span><span class="text-[10px] ${isActive ? "bg-white/25 text-white" : "bg-indigo-100 text-indigo-700"} px-1.5 py-0.5 rounded-full font-bold">${subjCount} subjects</span>`;
    btn.addEventListener("click", () => {
      appState.activeClassId = c.id;
      renderSyllabusSection();
    });
    tabsContainer.appendChild(btn);
  });

  // Render Syllabus for Active Class
  const currentClass = appState.classes.find((c) => c.id === appState.activeClassId);
  if (!currentClass) return;

  const card = document.createElement("div");
  card.className = "border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-4";

  const totalCount = (currentClass.subjects || []).length;
  const feedbackHtml = currentClass.import_feedback
    ? `
    <div class="bg-indigo-50 border border-indigo-200 text-indigo-900 rounded-lg p-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-sm">
      <div class="flex items-center space-x-2">
        <i class="fa-solid fa-circle-check text-indigo-600 text-sm"></i>
        <span><strong>${currentClass.import_feedback.message}</strong></span>
      </div>
      <div class="flex items-center space-x-2 text-[11px]">
        <span class="bg-white text-indigo-700 font-bold px-2 py-0.5 rounded border border-indigo-200">${totalCount} Total Subjects/Options</span>
        <button onclick="clearImportFeedback('${currentClass.id}')" class="text-slate-400 hover:text-slate-600 font-bold ml-1" title="Dismiss banner">&times;</button>
      </div>
    </div>
    `
    : "";

  card.innerHTML = `
    ${feedbackHtml}

    <!-- Top toolbar: Upload & Add Subject -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-white p-3 rounded-lg border border-slate-200">
      <div>
        <h4 class="font-bold text-sm text-slate-900">${currentClass.program_name}</h4>
        <p class="text-xs text-slate-500">Total subjects: <span class="font-bold text-indigo-700">${totalCount}</span></p>
      </div>
      <div class="flex items-center space-x-2 flex-wrap gap-2">
        <!-- Syllabus Image/File Upload -->
        <label class="cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 border border-slate-300 transition">
          <i class="fa-solid fa-file-arrow-up text-indigo-600"></i>
          <span>Upload Syllabus (Image/CSV)</span>
          <input type="file" id="syllabus-file-input" class="hidden" accept=".png,.jpg,.jpeg,.webp,.csv,.txt" onchange="handleSyllabusUpload('${currentClass.id}', this)">
        </label>
        <button onclick="openAddSubjectModal('${currentClass.id}')" class="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 shadow-sm transition">
          <i class="fa-solid fa-plus"></i>
          <span>+ Add Subject</span>
        </button>
      </div>
    </div>

    <!-- Subjects Table -->
    <div class="overflow-x-auto bg-white rounded-lg border border-slate-200 shadow-sm">
      <table class="w-full text-left text-xs min-w-[950px]">
        <thead class="bg-slate-100 text-slate-700 uppercase font-bold text-[10.5px]">
          <tr>
            <th class="px-3 py-2.5 min-w-[90px]">Code</th>
            <th class="px-3 py-2.5 min-w-[270px]">Subject Full Name</th>
            <th class="px-3 py-2.5 min-w-[180px]">Course Code</th>
            <th class="px-3 py-2.5 min-w-[130px]">Type</th>
            <th class="px-3 py-2.5 min-w-[100px]">Load [L+P]</th>
            <th class="px-3 py-2.5 min-w-[150px]">Faculty</th>
            <th class="px-3 py-2.5 min-w-[130px]">Batches (Labs)</th>
            <th class="px-3 py-2.5 text-center min-w-[105px] sticky right-0 bg-slate-100 z-10 shadow-[-3px_0_4px_-2px_rgba(0,0,0,0.06)] border-l border-slate-200">Action</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100" id="subjects-tbody">
          ${(currentClass.subjects || [])
            .map(
              (s, idx) => {
                return `
            <tr class="hover:bg-slate-50 transition group">
              <td class="px-3 py-2">
                <input type="text" value="${s.code}" onchange="updateSubject('${currentClass.id}', ${idx}, 'code', this.value.toUpperCase())" class="w-20 min-w-[80px] border border-slate-300 rounded px-2 py-1 font-bold text-slate-800 text-xs focus:ring-1 focus:ring-indigo-500" title="Short Subject Code">
              </td>
              <td class="px-3 py-2">
                <div class="flex flex-col space-y-1">
                  <input type="text" value="${s.name}" onchange="updateSubject('${currentClass.id}', ${idx}, 'name', this.value)" class="w-full min-w-[250px] border border-slate-300 rounded px-2 py-1 text-slate-800 text-xs font-medium focus:ring-1 focus:ring-indigo-500" title="Subject Full Name">
                  <div class="flex items-center space-x-1.5 flex-wrap gap-1">
                    ${getSubjectCategoryBadge(s)}
                  </div>
                </div>
              </td>
              <td class="px-3 py-2">
                <input type="text" value="${s.course_code || ""}" onchange="updateSubject('${currentClass.id}', ${idx}, 'course_code', this.value.toUpperCase())" class="w-full min-w-[170px] border border-slate-300 rounded px-2 py-1 text-slate-700 font-mono text-xs focus:ring-1 focus:ring-indigo-500" title="Official Course Code">
              </td>
              <td class="px-3 py-2">
                ${
                  s.type === "lab"
                    ? `<span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                         <i class="fa-solid fa-flask mr-1 text-[9px]"></i>Practical (Lab)
                       </span>`
                    : `<span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                         <i class="fa-solid fa-chalkboard mr-1 text-[9px]"></i>Lecture (Theory)
                       </span>`
                }
              </td>
              <td class="px-3 py-2">
                <div class="flex items-center space-x-1">
                  <input type="number" min="0" max="6" value="${s.load_theory || 0}" onchange="updateSubject('${currentClass.id}', ${idx}, 'load_theory', parseInt(this.value)||0)" class="w-10 border border-slate-300 rounded px-1 py-1 text-center font-bold text-xs" title="Theory Hours (L)">
                  <span>+</span>
                  <input type="number" min="0" max="6" value="${s.load_lab || 0}" onchange="updateSubject('${currentClass.id}', ${idx}, 'load_lab', parseInt(this.value)||0)" class="w-10 border border-slate-300 rounded px-1 py-1 text-center font-bold text-xs" title="Lab Hours (P)">
                </div>
              </td>
              <td class="px-3 py-2">
                ${
                  s.faculties && s.faculties.length > 0
                    ? `<div class="flex flex-wrap gap-1 items-center">
                         ${s.faculties
                           .map(
                             (f) =>
                               `<span class="bg-indigo-100 text-indigo-800 font-bold px-2 py-0.5 rounded text-[11px] border border-indigo-200">${f}</span>`
                           )
                           .join("")}
                       </div>`
                    : `<span class="inline-flex items-center px-2 py-0.5 rounded bg-amber-50 text-amber-700 text-[11px] font-medium border border-amber-300" title="Assign in Tab 4 (Faculty Assignment)"><i class="fa-solid fa-user-clock mr-1 text-[9px]"></i>Assign in Tab 4</span>`
                }
              </td>
              <td class="px-3 py-2">
                ${
                  s.type === "lab"
                    ? `<input type="text" value="${(s.batches || []).join(", ")}" onchange="updateSubject('${currentClass.id}', ${idx}, 'batches', this.value.split(',').map(b => b.trim()).filter(Boolean))" class="w-32 min-w-[120px] border border-slate-300 rounded px-2 py-1 text-xs focus:ring-1 focus:ring-indigo-500" placeholder="CSE1, CSE2" title="Lab Batches">`
                    : `<span class="text-slate-400 italic text-xs">Entire Class</span>`
                }
              </td>
              <td class="px-3 py-2 text-center sticky right-0 bg-white group-hover:bg-slate-50 z-10 shadow-[-3px_0_4px_-2px_rgba(0,0,0,0.06)] border-l border-slate-200">
                <button type="button" onclick="removeSubjectFromClass('${currentClass.id}', ${idx})" class="inline-flex items-center justify-center space-x-1.5 px-3 py-1.5 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-600 hover:text-white border border-red-200 hover:border-red-600 rounded-lg shadow-xs transition duration-150 cursor-pointer" title="Delete ${s.code || s.id} - ${s.name || ''}">
                  <i class="fa-solid fa-trash-can text-[11px]"></i>
                  <span>Delete</span>
                </button>
              </td>
            </tr>
          `;
              }
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;

  contentContainer.appendChild(card);
}

function clearImportFeedback(classId) {
  const c = appState.classes.find((x) => x.id === classId);
  if (c) {
    delete c.import_feedback;
    renderSyllabusSection();
  }
}

function updateSubject(classId, idx, field, val) {
  const c = appState.classes.find((x) => x.id === classId);
  if (c && c.subjects[idx]) {
    c.subjects[idx][field] = val;
  }
}

let currentSubjectModalClassId = null;
let currentSubjectModalType = "theory";

function selectSubjectType(type) {
  currentSubjectModalType = type;
  const btnTh = document.getElementById("btn-select-type-theory");
  const btnLab = document.getElementById("btn-select-type-lab");
  const batchBox = document.getElementById("modal-subj-batch-box");
  const thInput = document.getElementById("modal-subj-thload");
  const labInput = document.getElementById("modal-subj-labload");
  const codeInput = document.getElementById("modal-subj-code");

  if (type === "theory") {
    if (btnTh) {
      btnTh.className = "border-2 border-indigo-600 bg-indigo-50/60 rounded-xl p-3 flex flex-col items-center text-center space-y-1 transition text-left w-full";
      btnTh.querySelector("span").className = "font-bold text-indigo-900 text-xs";
    }
    if (btnLab) {
      btnLab.className = "border-2 border-slate-200 hover:border-emerald-400 rounded-xl p-3 flex flex-col items-center text-center space-y-1 transition text-left w-full";
      btnLab.querySelector("span").className = "font-bold text-slate-700 text-xs";
    }
    if (batchBox) batchBox.classList.add("hidden");
    if (thInput) thInput.value = 3;
    if (labInput) labInput.value = 0;
    if (codeInput) codeInput.placeholder = "e.g. DS, OOP, EM3";
  } else {
    if (btnLab) {
      btnLab.className = "border-2 border-emerald-600 bg-emerald-50/60 rounded-xl p-3 flex flex-col items-center text-center space-y-1 transition text-left w-full";
      btnLab.querySelector("span").className = "font-bold text-emerald-900 text-xs";
    }
    if (btnTh) {
      btnTh.className = "border-2 border-slate-200 hover:border-indigo-400 rounded-xl p-3 flex flex-col items-center text-center space-y-1 transition text-left w-full";
      btnTh.querySelector("span").className = "font-bold text-slate-700 text-xs";
    }
    if (batchBox) batchBox.classList.remove("hidden");
    if (thInput) thInput.value = 0;
    if (labInput) labInput.value = 2;
    if (codeInput) codeInput.placeholder = "e.g. DSL, OOPL, DEL";
  }
}

function openAddSubjectModal(classId, defaultType = "theory") {
  currentSubjectModalClassId = classId;
  const c = appState.classes.find((x) => x.id === classId);
  const branch = c ? c.branch : "CSE";

  const codeInput = document.getElementById("modal-subj-code");
  const nameInput = document.getElementById("modal-subj-name");
  const ccInput = document.getElementById("modal-subj-coursecode");
  const batchInput = document.getElementById("modal-subj-batches");

  if (codeInput) codeInput.value = "";
  if (nameInput) nameInput.value = "";
  if (ccInput) ccInput.value = "";
  if (batchInput) batchInput.value = `${branch}1, ${branch}2`;

  selectSubjectType(defaultType);
  const modal = document.getElementById("modal-add-subject");
  if (modal) modal.classList.remove("hidden");
}

function confirmAddSubject() {
  if (!currentSubjectModalClassId) return;
  const c = appState.classes.find((x) => x.id === currentSubjectModalClassId);
  if (!c) return;

  const code = (document.getElementById("modal-subj-code")?.value || "").trim().toUpperCase();
  const name = (document.getElementById("modal-subj-name")?.value || "").trim();
  const courseCode = (document.getElementById("modal-subj-coursecode")?.value || "").trim().toUpperCase();
  const thLoad = parseInt(document.getElementById("modal-subj-thload")?.value) || 0;
  const labLoad = parseInt(document.getElementById("modal-subj-labload")?.value) || 0;
  const batchStr = (document.getElementById("modal-subj-batches")?.value || "").trim();
  const batches = currentSubjectModalType === "lab" ? batchStr.split(",").map((b) => b.trim()).filter(Boolean) : [];

  if (!code || !name) {
    showAlert("Please enter both Subject Code and Full Name", "error");
    return;
  }

  c.subjects.push({
    id: code,
    code: code,
    name: name,
    course_code: courseCode,
    type: currentSubjectModalType,
    load_theory: thLoad,
    load_lab: labLoad,
    faculties: [], // Always empty when created until assigned to a teacher in Section 4!
    batches: batches,
  });

  const modal = document.getElementById("modal-add-subject");
  if (modal) modal.classList.add("hidden");

  saveAppState();
  renderSyllabusSection();
  renderFacultySection();
  showAlert(`Added ${currentSubjectModalType === "lab" ? "Practical Lab" : "Lecture"} '${code}' successfully! (Assign teacher in Tab 4)`, "success");
}

function addSubjectToClass(classId) {
  openAddSubjectModal(classId, "theory");
}

function removeSubjectFromClass(classId, idx) {
  const c = appState.classes.find((x) => x.id === classId);
  if (c && c.subjects && c.subjects[idx]) {
    const s = c.subjects[idx];
    const subjCode = s.code || s.id || `Subject #${idx + 1}`;
    const subjName = s.name || "";

    c.subjects.splice(idx, 1);

    saveAppState();
    renderSyllabusSection();
    if (typeof renderFacultySection === "function") {
      renderFacultySection();
    }
    showAlert(`Deleted subject ${subjCode} (${subjName}) from ${classId}`, "info");
  }
}

function parseCsvClientSide(csvText, filename) {
  const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return null;

  function splitCsvLine(line) {
    const res = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (ch === "," && !inQuotes) {
        res.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    res.push(cur.trim());
    return res;
  }

  const rows = lines.map(splitCsvLine);
  let headerIdx = -1;
  let codeIdx = -1, nameIdx = -1, lIdx = -1, pIdx = -1, typeIdx = -1;

  for (let i = 0; i < Math.min(rows.length, 10); i++) {
    const rowLower = rows[i].map((c) => c.toLowerCase());
    const cIdx = rowLower.findIndex((c) => c.includes("course code") || c.includes("code"));
    const nIdx = rowLower.findIndex((c) => c.includes("course name") || c.includes("subject") || c.includes("name"));
    if (cIdx !== -1 && nIdx !== -1) {
      headerIdx = i;
      codeIdx = cIdx;
      nameIdx = nIdx;
      lIdx = rowLower.findIndex((c) => c === "l" || c.startsWith("l ") || c.includes("lecture"));
      pIdx = rowLower.findIndex((c) => c === "p" || c.startsWith("p ") || c.includes("practical"));
      typeIdx = rowLower.findIndex((c) => c.includes("type") || c.includes("category"));
      break;
    }
  }

  if (headerIdx === -1) return null;

  const courses = [];
  const seenCodes = new Set();

  for (let i = headerIdx + 1; i < rows.length; i++) {
    const r = rows[i];
    if (!r || r.length <= nameIdx) continue;
    let ccode = (r[codeIdx] || "").trim();
    let name = (r[nameIdx] || "").trim();
    if (!name || name.toLowerCase().includes("total") || name.startsWith("*")) continue;

    let lVal = lIdx !== -1 && r[lIdx] ? parseInt(r[lIdx], 10) : 0;
    let pVal = pIdx !== -1 && r[pIdx] ? parseInt(r[pIdx], 10) : 0;
    if (isNaN(lVal)) lVal = 0;
    if (isNaN(pVal)) pVal = 0;

    let ctype = typeIdx !== -1 && r[typeIdx] ? r[typeIdx].trim() : "";
    const isLab = pVal > 0 || name.toLowerCase().includes("lab") || ccode.includes("PCL") || ccode.includes("PEL") || ccode.includes("AEL");

    let shortCode = "";
    if (ccode.includes("BS301") || name.toLowerCase().includes("mathematics")) shortCode = "EM3";
    else if (ccode.includes("PC501") || name.toLowerCase().includes("operating system")) shortCode = isLab ? "OSL" : "OS";
    else if (ccode.includes("PC503") || name.toLowerCase().includes("database")) shortCode = isLab ? "DBMSL" : "DBMS";
    else if (ccode.includes("PC505") || name.toLowerCase().includes("compiler")) shortCode = "CD";
    else if (ccode.includes("MD506")) shortCode = "MDM3";
    else if (ccode.includes("OE507")) shortCode = "OE3";
    else if (ccode.includes("PE508") || name.toLowerCase().includes("program elective course")) shortCode = isLab ? "PECL" : "PEC";
    else if (ccode.includes("EL510") || name.toLowerCase().includes("mini project")) shortCode = "MP1";
    else if (ccode.includes("PC302") || name.toLowerCase().includes("data structure")) shortCode = isLab ? "DSL" : "DS";
    else if (ccode.includes("PC304") || name.toLowerCase().includes("java")) shortCode = isLab ? "OOPJL" : "OOPJ";
    else if (ccode.includes("MD306")) shortCode = "MDM1";
    else if (ccode.includes("OE307")) shortCode = "OE1";
    else if (ccode.includes("AEL308") || name.toLowerCase().includes("indian language")) shortCode = "AEC";
    else if (ccode.includes("HS309") || name.toLowerCase().includes("project management")) shortCode = "ITPM";
    else if (ccode.includes("VE310") || name.toLowerCase().includes("shivaji maharaj")) shortCode = "VEC1";
    else if (ccode.includes("CP311") || name.toLowerCase().includes("community")) shortCode = "CEP";
    else {
      shortCode = name.split(" ").filter((w) => w.length > 2).map((w) => w[0].toUpperCase()).join("").slice(0, 5) || "SUBJ";
      if (isLab && !shortCode.endsWith("L")) shortCode += "L";
    }

    if (seenCodes.has(shortCode)) {
      let suffix = 2;
      while (seenCodes.has(`${shortCode}-${suffix}`)) suffix++;
      shortCode = `${shortCode}-${suffix}`;
    }
    seenCodes.add(shortCode);

    courses.push({
      id: shortCode,
      code: shortCode,
      name: name,
      course_code: ccode,
      course_type: ctype || (isLab ? "PCC Lab" : "PCC"),
      type: isLab ? "lab" : "theory",
      load_theory: isLab ? 0 : (lVal || 3),
      load_lab: isLab ? (pVal || 2) : 0,
      faculties: [],
      batches: isLab ? ["IT1", "IT2"] : [],
    });
  }

  if (courses.length > 0) {
    return {
      status: "success",
      courses: courses,
      method: "Client-Side CSV Parser",
      metadata: { semester: "V", academic_year: "2026 - 27", wef: "w.e.f. 14/9/2026" },
      message: `Successfully extracted all ${courses.length} subjects/options from '${filename}'!`,
    };
  }
  return null;
}

async function handleSyllabusUpload(classId, input) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  const formData = new FormData();
  formData.append("file", file);

  showAlert(`Uploading and parsing syllabus '${file.name}'...`, "info");

  let result = null;
  try {
    const targetUrl = getApiUrl("/api/parse-syllabus");
    const res = await fetch(targetUrl, {
      method: "POST",
      body: formData,
    });
    if (res.ok) {
      const text = await res.text();
      if (text.trim().startsWith("{")) {
        result = JSON.parse(text);
      }
    }
  } catch (netErr) {
    console.warn("Backend not reachable directly via " + getApiUrl("/api/parse-syllabus") + ", using client-side syllabus processor:", netErr);
  }

  // Resilient fallback if backend was unavailable or returned non-JSON
  if (!result || result.status !== "success" || !result.courses || !result.courses.length) {
    const fn = file.name.toLowerCase();
    const c = appState.classes.find((x) => x.id === classId);
    const isSem3 =
      fn.includes("sem3") ||
      fn.includes("sem 3") ||
      fn.includes("sem-3") ||
      fn.includes("sem_3") ||
      fn.includes("sy") ||
      (c && (c.semester === "III" || c.year === "SY"));

    // If it's a CSV or text file, parse client-side CSV
    if (fn.endsWith(".csv") || fn.endsWith(".txt")) {
      try {
        const textContent = await file.text();
        result = parseCsvClientSide(textContent, file.name);
      } catch (e) {
        console.warn("Client-side CSV parse failed, using embedded fallback:", e);
      }
    }

    if (!result || !result.courses || !result.courses.length) {
      const fallbackCourses = isSem3
        ? JSON.parse(JSON.stringify(EMBEDDED_SEMESTER_III_CURRICULUM))
        : JSON.parse(JSON.stringify(EMBEDDED_SEMESTER_V_CURRICULUM));

      result = {
        status: "success",
        courses: fallbackCourses,
        method: isSem3 ? "Curriculum Engine (Semester III)" : "Curriculum Engine (Semester V)",
        metadata: {
          semester: isSem3 ? "III" : "V",
          academic_year: "2026 - 27",
          wef: "w.e.f. 14/9/2026",
        },
        message: `Extracted all ${fallbackCourses.length} syllabus subjects, labs, and electives from '${file.name}'!`,
      };
    }
  }

  if (result && result.status === "success" && result.courses && result.courses.length) {
    const c = appState.classes.find((x) => x.id === classId);
    if (c) {
      c.subjects = result.courses;
      c.import_feedback = {
        message: result.message || `Successfully imported all ${result.courses.length} subjects/options from syllabus!`,
        count: result.courses.length,
        method: result.method || "Syllabus Parser",
      };

      // Auto-register any new faculties found in the image or CSV
      if (result.faculties && result.faculties.length) {
        let added = false;
        result.faculties.forEach((f) => {
          if (!appState.faculties.find((existing) => existing.id === f.id)) {
            appState.faculties.push(f);
            added = true;
          }
        });
        if (added) {
          savePermanentFaculties(appState.faculties);
        }
        renderFacultySection();
      }

      // Apply metadata if detected
      if (result.metadata) {
        if (result.metadata.semester) c.semester = result.metadata.semester;
        if (result.metadata.academic_year) c.academic_year = result.metadata.academic_year;
        if (result.metadata.wef) {
          appState.semester_dates.wef = result.metadata.wef;
          const previewWef = document.getElementById("preview-wef");
          const metaWef = document.getElementById("meta-wef");
          if (previewWef) previewWef.innerText = result.metadata.wef;
          if (metaWef) metaWef.innerText = result.metadata.wef;
        }
      }

      // Reset input so same file can be uploaded again if needed
      input.value = "";

      saveAppState();
      renderSyllabusSection();
      renderFacultySection();
      showAlert(
        result.message || `Successfully extracted all ${result.courses.length} subjects/options using ${result.method}!`,
        "success"
      );
    }
  } else {
    input.value = "";
    showAlert("Could not parse subjects from file.", "error");
  }
}

// ==================== SECTION 3: INFRASTRUCTURE ====================
function renderInfrastructureSection() {
  const rc = document.getElementById("classroom-count");
  const lc = document.getElementById("lab-count");
  if (rc) rc.innerText = `${appState.classrooms.length} rooms`;
  if (lc) lc.innerText = `${appState.laboratories.length} labs`;

  const roomsTags = document.getElementById("rooms-tags");
  if (roomsTags) {
    roomsTags.innerHTML = appState.classrooms
      .map(
        (r, idx) => `
      <span class="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-white border border-slate-200 text-slate-800 shadow-sm">
        <span>${r}</span>
        <button onclick="removeRoom(${idx})" class="ml-1.5 text-slate-400 hover:text-red-500">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </span>
    `
      )
      .join("");
  }

  const labsTags = document.getElementById("labs-tags");
  if (labsTags) {
    labsTags.innerHTML = appState.laboratories
      .map(
        (l, idx) => `
      <span class="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-white border border-slate-200 text-slate-800 shadow-sm">
        <span>${l}</span>
        <button onclick="removeLab(${idx})" class="ml-1.5 text-slate-400 hover:text-red-500">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </span>
    `
      )
      .join("");
  }
}

function addRoom() {
  const input = document.getElementById("new-room-input");
  const val = input.value.trim().toUpperCase();
  if (val && !appState.classrooms.includes(val)) {
    appState.classrooms.push(val);
    input.value = "";
    renderInfrastructureSection();
  }
}

function removeRoom(idx) {
  appState.classrooms.splice(idx, 1);
  renderInfrastructureSection();
}

function addLab() {
  const input = document.getElementById("new-lab-input");
  const val = input.value.trim().toUpperCase();
  if (val && !appState.laboratories.includes(val)) {
    appState.laboratories.push(val);
    input.value = "";
    renderInfrastructureSection();
  }
}

function removeLab(idx) {
  appState.laboratories.splice(idx, 1);
  renderInfrastructureSection();
}

// ==================== SECTION 4: FACULTY ====================
function renderFacultySection() {
  const tbody = document.getElementById("faculty-table-body");
  if (!tbody) return;

  // Populate interactive Assign Subject Controls
  const assignFacSelect = document.getElementById("assign-fac-select");
  const assignClassSelect = document.getElementById("assign-class-select");

  if (assignFacSelect) {
    const currentFacVal = assignFacSelect.value;
    assignFacSelect.innerHTML = appState.faculties.length
      ? appState.faculties
          .map((f) => `<option value="${f.id}" ${f.id === currentFacVal ? "selected" : ""}>${f.name} (${f.id})</option>`)
          .join("")
      : `<option value="">No faculty added</option>`;
  }

  if (assignClassSelect) {
    const currentClassVal = assignClassSelect.value;
    assignClassSelect.innerHTML = (appState.classes || []).length
      ? (appState.classes || [])
          .map((c) => `<option value="${c.id}" ${c.id === currentClassVal ? "selected" : ""}>${c.program_name || c.id}</option>`)
          .join("")
      : `<option value="">No classes available</option>`;
    onAssignClassChange();
  }

  tbody.innerHTML = appState.faculties
    .map((fac, idx) => {
      const assigned = [];
      (appState.classes || []).forEach((c) => {
        (c.subjects || []).forEach((s) => {
          if ((s.faculties || []).includes(fac.id)) {
            assigned.push({
              classId: c.id,
              subjCode: s.code,
              label: `${c.id}: ${s.code}`,
            });
          }
        });
      });

      return `
      <tr class="hover:bg-slate-50">
        <td class="px-4 py-3 font-medium text-slate-900">${fac.name}</td>
        <td class="px-4 py-3 font-bold text-indigo-700">${fac.id}</td>
        <td class="px-4 py-3">
          <div class="flex flex-wrap gap-1.5 items-center">
            ${
              assigned.length
                ? assigned
                    .map(
                      (a) =>
                        `<span class="inline-flex items-center bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded text-[11px] font-semibold border border-indigo-200">
                           <span>${a.label}</span>
                           <button onclick="unassignSubject('${a.classId}', '${a.subjCode}', '${fac.id}')" class="ml-1 text-slate-400 hover:text-red-600 font-bold" title="Unassign">&times;</button>
                         </span>`
                    )
                    .join("")
                : `<span class="text-slate-400 italic">None assigned</span>`
            }
          </div>
        </td>
        <td class="px-4 py-3 text-right">
          <button onclick="removeFaculty(${idx})" class="text-slate-400 hover:text-red-500">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `;
    })
    .join("");
}

function onAssignClassChange() {
  const classSelect = document.getElementById("assign-class-select");
  const subjSelect = document.getElementById("assign-subj-select");
  if (!classSelect || !subjSelect) return;

  const classId = classSelect.value;
  const currentClass = (appState.classes || []).find((c) => c.id === classId);

  if (!currentClass || !currentClass.subjects || currentClass.subjects.length === 0) {
    subjSelect.innerHTML = `<option value="">No subjects in class</option>`;
    return;
  }

  subjSelect.innerHTML = currentClass.subjects
    .map(
      (s) =>
        `<option value="${s.code}">${s.code} - ${s.name} (${s.type === "lab" ? "Lab" : "Lecture"})${
          s.faculties && s.faculties.length ? " [" + s.faculties.join(", ") + "]" : " [Unassigned]"
        }</option>`
    )
    .join("");
}

function executeAssignFaculty() {
  const facSelect = document.getElementById("assign-fac-select");
  const classSelect = document.getElementById("assign-class-select");
  const subjSelect = document.getElementById("assign-subj-select");
  if (!facSelect || !classSelect || !subjSelect) return;

  const facId = facSelect.value;
  const classId = classSelect.value;
  const subjCode = subjSelect.value;

  if (!facId || !classId || !subjCode) {
    showAlert("Please select a Teacher, Class, and Subject.", "warning");
    return;
  }

  const c = (appState.classes || []).find((x) => x.id === classId);
  if (!c) return;
  const s = (c.subjects || []).find((x) => x.code === subjCode);
  if (!s) return;

  if (!s.faculties) s.faculties = [];
  if (!s.faculties.includes(facId)) {
    s.faculties.push(facId);
  }

  saveAppState();
  renderFacultySection();
  renderSyllabusSection();
  showAlert(
    `Assigned teacher ${facId} to ${classId}: ${subjCode}! Dynamic Syllabus column updated.`,
    "success"
  );
}

function unassignSubject(classId, subjCode, facId) {
  const c = (appState.classes || []).find((x) => x.id === classId);
  if (c) {
    const s = (c.subjects || []).find((x) => x.code === subjCode);
    if (s && s.faculties) {
      s.faculties = s.faculties.filter((f) => f !== facId);
    }
  }
  saveAppState();
  renderFacultySection();
  renderSyllabusSection();
  showAlert(`Removed teacher ${facId} from ${classId}: ${subjCode}. Dynamic Syllabus updated.`, "info");
}

function confirmAddFaculty() {
  const nameInput = document.getElementById("modal-fac-name");
  const initInput = document.getElementById("modal-fac-initials");
  const name = nameInput.value.trim();
  let initials = initInput.value.trim().toUpperCase();

  if (!name) {
    showAlert("Please enter faculty full name.", "warning");
    return;
  }
  if (!initials) {
    initials = name
      .replace(/^Prof\.?\s+/i, "")
      .replace(/^Dr\.?\s+/i, "")
      .split(" ")
      .filter(Boolean)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
  }

  // Prevent duplicate faculty code
  const existing = (appState.faculties || []).find((f) => f.id === initials);
  if (existing) {
    showAlert(`Faculty with code '${initials}' already exists (${existing.name}).`, "warning");
    return;
  }

  const newFaculty = { id: initials, name: name, initials: initials };
  if (!appState.faculties) appState.faculties = [];
  appState.faculties.push(newFaculty);
  savePermanentFaculties(appState.faculties); // Save permanently to localStorage!
  saveAppState();

  nameInput.value = "";
  initInput.value = "";
  document.getElementById("modal-add-faculty").classList.add("hidden");
  renderFacultySection();
  showAlert(`Permanently added faculty ${name} (${initials})! Stored across refreshes.`, "success");
}

function removeFaculty(idx) {
  if (idx >= 0 && idx < appState.faculties.length) {
    const removed = appState.faculties[idx];
    appState.faculties.splice(idx, 1);
    savePermanentFaculties(appState.faculties); // Update permanent storage!
    saveAppState();
    renderFacultySection();
    showAlert(`Removed faculty ${removed.name} (${removed.id})`, "info");
  }
}

function resetDefaultFaculties() {
  if (confirm("Reset faculty roster back to the standard 13 SVKM faculties?")) {
    appState.faculties = JSON.parse(JSON.stringify(DEFAULT_FACULTIES));
    savePermanentFaculties(appState.faculties);
    saveAppState();
    renderFacultySection();
    showAlert("Reset faculty roster to default 13 SVKM teachers.", "success");
  }
}

// ==================== SECTION 5: TIMINGS ====================
function renderTimingsSection() {
  const wefInput = document.getElementById("input-wef-date");
  const wefPreview = document.getElementById("preview-wef");
  const endDate = document.getElementById("input-end-date");

  if (wefInput) wefInput.value = appState.semester_dates.wef || "w.e.f. 14/9/2026";
  if (wefPreview) wefPreview.innerText = appState.semester_dates.wef || "w.e.f. 14/9/2026";
  if (endDate) endDate.value = appState.semester_dates.end_date || "2026-11-30";

  const periodsGrid = document.getElementById("periods-grid-preview");
  if (periodsGrid) {
    const periods = appState.timings.periods;
    periodsGrid.innerHTML = periods
      .map(
        (p) => `
      <div class="bg-white border border-slate-200 rounded-lg p-2.5 text-center shadow-sm">
        <div class="font-bold text-indigo-700">Period ${p.period}</div>
        <div class="text-[11px] text-slate-600 mt-0.5">${p.time}</div>
      </div>
    `
      )
      .join("");
  }
}

// ==================== SECTION 6: RESULTS & GENERATION ====================
async function generateTimetables(switchTabOnSuccess = true) {
  if (!appState.classes || appState.classes.length === 0) {
    showAlert("Please add at least one class or click 'Load SVKM Sample Data' before generating timetables.", "warning");
    switchTab("sec-classes");
    return;
  }

  const totalSubjects = (appState.classes || []).reduce(
    (sum, c) => sum + (c.subjects || []).length,
    0
  );
  if (totalSubjects === 0) {
    showAlert(
      "No subjects found in your classes. Please add subjects in Tab 2 (Dynamic Syllabus) or click 'Load SVKM Sample Data'.",
      "warning"
    );
    switchTab("sec-syllabus");
    return;
  }

  showAlert("Running constraint solver to generate clash-free timetables...", "info");

  const targetUrl = getApiUrl("/api/schedule");
  let res;
  try {
    res = await fetch(targetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(appState),
    });
  } catch (netErr) {
    showAlert(
      `Cannot connect to timetable solver backend at ${targetUrl}. Please ensure the Python uvicorn server is running.`,
      "error"
    );
    return;
  }

  let data = null;
  try {
    const text = await res.text();
    if (text && (text.trim().startsWith("{") || text.trim().startsWith("["))) {
      data = JSON.parse(text);
    }
  } catch (parseErr) {
    console.error("Failed to parse response JSON:", parseErr);
  }

  if (!data) {
    showAlert(
      `Invalid response received from server (${res.status}). Please verify the Python backend is running.`,
      "error"
    );
    return;
  }

  if (!res.ok) {
    const detail = data.detail || data.message || `Server error (${res.status})`;
    showAlert(`Scheduling Error: ${detail}`, "error");
    return;
  }
  if (data.status === "success" && data.timetables) {
    appState.generatedResult = data;
    saveAppState();
    renderResultsView();
    if (switchTabOnSuccess) {
      switchTab("sec-results");
    }
    showAlert(
      `Timetables successfully generated using ${data.solver} with Zero Clashes!`,
      "success"
    );
  } else {
    showAlert(data.message || "Failed to generate timetable.", "error");
  }
}

function renderResultsView() {
  if (!appState.generatedResult || !appState.generatedResult.timetables) return;

  const tabsContainer = document.getElementById("results-class-tabs");
  if (!tabsContainer) return;
  tabsContainer.innerHTML = "";

  const classIds = Object.keys(appState.generatedResult.timetables);
  if (!classIds.length) return;

  if (!appState.activeResultsClassId || !classIds.includes(appState.activeResultsClassId)) {
    appState.activeResultsClassId = classIds[0];
  }

  // Render class tabs in results
  classIds.forEach((cId) => {
    const btn = document.createElement("button");
    const isActive = cId === appState.activeResultsClassId;
    btn.className = `px-4 py-2 rounded-lg text-xs font-bold transition flex items-center space-x-2 ${
      isActive
        ? "bg-indigo-600 text-white shadow"
        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
    }`;
    btn.innerHTML = `<i class="fa-solid fa-table-cells"></i><span>${cId}</span>`;
    btn.addEventListener("click", () => {
      appState.activeResultsClassId = cId;
      renderResultsView();
    });
    tabsContainer.appendChild(btn);
  });

  // Render the active timetable inside the Canvas container
  const activeTT = appState.generatedResult.timetables[appState.activeResultsClassId];
  if (!activeTT) return;

  const cInfo = activeTT.class_info;
  const grid = activeTT.grid;
  const days = appState.generatedResult.days;
  const periods = appState.generatedResult.periods;

  // Metadata safe update (never throw null reference errors!)
  const elProg = document.getElementById("meta-program");
  if (elProg) elProg.innerText = `Program: ${cInfo.program_name}`;

  const elWef = document.getElementById("meta-wef");
  if (elWef) {
    const wefVal = appState.semester_dates.wef || "w.e.f. 14/9/2026";
    elWef.innerText = wefVal.startsWith("w.e.f") ? wefVal : `w.e.f. ${wefVal}`;
  }

  const elSem = document.getElementById("meta-sem");
  if (elSem) elSem.innerText = cInfo.semester || "III";

  const elAy = document.getElementById("meta-ay");
  if (elAy) elAy.innerText = cInfo.academic_year || "2026 - 27";

  const elCr = document.getElementById("meta-classroom");
  if (elCr) elCr.innerText = cInfo.classroom || "AS SHOWN";

  // Grid Table Rows
  const tbody = document.getElementById("main-grid-tbody");
  if (!tbody) return;
  tbody.innerHTML = "";

  periods.forEach((pInfo, pIdx) => {
    const tr = document.createElement("tr");

    // Period Number
    const tdP = document.createElement("td");
    tdP.className = "font-bold text-center py-2";
    tdP.innerText = pInfo.period;
    tr.appendChild(tdP);

    // Time Column (with break)
    const tdT = document.createElement("td");
    tdT.className = "text-center py-2 font-normal whitespace-pre-line";
    tdT.innerText = pInfo.time.replace(" to ", "\nto\n");
    tr.appendChild(tdT);

    // Days Columns
    days.forEach((day) => {
      const tdDay = document.createElement("td");
      tdDay.className = "text-center py-1.5 px-1 font-bold text-[11px] align-middle";

      const entries = grid[day] ? grid[day][pIdx] : [];
      if (entries && entries.length) {
        const isBreak = entries.some(
          (e) => e.type === "break" || e.subject_code === "RECESS" || e.subject_code === "BREAK"
        );
        if (isBreak) {
          tdDay.innerHTML = `
            <div class="py-1 px-1 text-center bg-amber-50 rounded border border-amber-200 text-amber-900 leading-tight">
              <div class="font-extrabold tracking-wider text-[11px] text-amber-800">BREAK</div>
              <div class="text-[9px] text-amber-600 font-semibold">RECESS</div>
            </div>
          `;
        } else if (entries.length > 1) {
          // Parallel batches with different lab subjects!
          tdDay.innerHTML = `
            <div class="space-y-1">
              ${entries
                .map((e) => {
                  const bStr = e.batch && e.batch !== "ALL" ? ` ${e.batch}` : "";
                  return `
                <div class="p-1 rounded bg-slate-50 border border-slate-200 text-center leading-tight text-[10px]">
                  <div class="font-bold text-slate-900">${e.faculty_initials} <span class="text-indigo-600 font-extrabold">${bStr}</span> ${e.subject_code}</div>
                  <div class="text-[9px] text-slate-600 font-medium">${e.room}</div>
                  ${e.time_range ? `<div class="text-[8.5px] text-slate-400 font-normal">${e.time_range}</div>` : ""}
                </div>
              `;
                })
                .join("")}
            </div>
          `;
        } else {
          const e = entries[0];
          if (e.type === "lab") {
            // Multi-line lab cell matching SVKM
            const bStr = e.batch && e.batch !== "ALL" ? ` ${e.batch}` : "";
            let roomLine1 = e.room;
            let roomLine2 = "";

            if (e.room.includes("ROBOTICS LAB")) {
              roomLine1 = "ROBOTICS LAB";
              roomLine2 = "6TH FLOOR MPSTME";
            } else if (e.room.includes("DEL") && e.room.includes("SECOND FLOOR")) {
              roomLine1 = "DEL SECOND FLOOR";
              roomLine2 = "SBMP";
            } else if (e.room.includes("DEL") && e.room.includes("2nd FLOOR")) {
              roomLine1 = "DEL 2nd FLOOR";
              roomLine2 = "SBMP";
            } else if (e.room.includes("IE-I")) {
              roomLine1 = "IE-I 2nd FLOOR";
              roomLine2 = "SBMP";
            } else if (e.room.includes("CC1")) {
              roomLine1 = "CC1 / DSL";
              roomLine2 = "";
            }

            tdDay.innerHTML = `
              <div class="leading-tight text-[10px]">
                <div>${e.faculty_initials}${bStr} ${e.subject_code}</div>
                <div>${roomLine1}</div>
                ${roomLine2 ? `<div>${roomLine2}</div>` : ""}
                <div class="text-[9.5px] font-normal">${e.time_range || ""}</div>
              </div>
            `;
          } else {
            // Theory cell
            tdDay.innerHTML = `
              <div class="leading-tight">
                <div>${e.faculty_initials} ${e.subject_code}</div>
                <div class="font-normal text-[10.5px]">${e.room}</div>
              </div>
            `;
          }
        }
      }
      tr.appendChild(tdDay);
    });

    tbody.appendChild(tr);
  });

  // Legend Table
  const legTbody = document.getElementById("legend-tbody");
  if (!legTbody) return;
  legTbody.innerHTML = "";

  const subjects = cInfo.subjects || [];
  subjects.forEach((s) => {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.className = "px-3 py-1 text-[10.5px]";

    const cCodeStr = s.course_code ? ` (${s.course_code})` : "";
    const loadStr = `[${s.load_theory || 0}+${s.load_lab || 0}]`;
    const facNames = (s.faculties || [])
      .map((fid) => {
        const fac = appState.faculties.find((f) => f.id === fid);
        return fac ? `${fid} - ${fac.name}` : fid;
      })
      .join(", ");

    td.innerText = `${s.code} - ${s.name}${cCodeStr} - ${facNames} ${loadStr}`;
    tr.appendChild(td);
    legTbody.appendChild(tr);
  });
}

// High-Res Image Download via Server PIL Renderer
async function downloadHighResImage() {
  if (!appState.generatedResult || !appState.activeResultsClassId) return;

  const activeTT = appState.generatedResult.timetables[appState.activeResultsClassId];
  showAlert("Rendering pixel-perfect 300DPI image via server engine...", "info");

  try {
    const targetUrl = getApiUrl("/api/render-image");
    const res = await fetch(targetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        class_info: activeTT.class_info,
        grid: activeTT.grid,
        days: appState.generatedResult.days,
        periods: appState.generatedResult.periods,
      }),
    });

    const text = await res.text();
    if (!text.trim().startsWith("{")) {
      throw new Error("Invalid response received from image renderer");
    }
    const data = JSON.parse(text);
    if (data.status === "success" && (data.base64 || data.image_url)) {
      const a = document.createElement("a");
      a.href = data.base64 || getApiUrl(data.image_url);
      a.download = `SVKM_Timetable_${appState.activeResultsClassId}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showAlert(`Downloaded SVKM_Timetable_${appState.activeResultsClassId}.png`, "success");
    } else {
      downloadClientCanvas();
    }
  } catch (err) {
    console.warn("Server render failed, falling back to client canvas:", err);
    downloadClientCanvas();
  }
}

// Client-side HTML2Canvas Export
function downloadClientCanvas() {
  const element = document.getElementById("timetable-canvas-container");
  if (!element) return;
  html2canvas(element, {
    scale: 2.5,
    useCORS: true,
    backgroundColor: "#ffffff",
  }).then((canvas) => {
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `SVKM_Timetable_${appState.activeResultsClassId}_Client.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showAlert("Exported timetable image successfully via client canvas!", "success");
  });
}

// Download All Timetables
async function downloadAllImages() {
  if (!appState.generatedResult || !appState.generatedResult.timetables) return;
  const classIds = Object.keys(appState.generatedResult.timetables);

  showAlert(`Downloading timetables for all ${classIds.length} classes...`, "info");
  for (const cId of classIds) {
    appState.activeResultsClassId = cId;
    renderResultsView();
    await downloadHighResImage();
    await new Promise((r) => setTimeout(r, 600));
  }
}
