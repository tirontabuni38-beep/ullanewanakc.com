// Data lengkap contoh mahasiswa untuk simulasi login dan dashboard
const demoStudents = [
  {
    npm: "G1A023001",
    password: "Mhs12345",
    name: "Rizky Pratama",
    fakultas: "Teknik",
    prodi: "Informatika",
    angkatan: "2023",
    semester: 6,
    ipk: "3.78",
    sksLulus: 108,
    sksSemesterIni: 20,
    status: "AKTIF",
    dosenPa: "Dr. Budi Santoso, S.T., M.Kom.",
    email: "g1a023001@student.kampus.ac.id",
    jadwal: [
      {
        hari: "Senin",
        waktu: "08:00 - 10:30",
        kode: "IF301",
        matkul: "Pemrograman Web Lanjut",
        sks: 3,
        ruang: "Lab Komputer 1",
        dosen: "Andi Wijaya, M.Kom."
      },
      {
        hari: "Selasa",
        waktu: "10:30 - 12:10",
        kode: "IF304",
        matkul: "Kecerdasan Buatan",
        sks: 3,
        ruang: "Gedung C R.204",
        dosen: "Dr. Siti Aminah, M.T."
      },
      {
        hari: "Rabu",
        waktu: "13:30 - 15:10",
        kode: "IF308",
        matkul: "Keamanan Siber",
        sks: 2,
        ruang: "Gedung C R.102",
        dosen: "Hendra Kusuma, M.Cs."
      },
      {
        hari: "Kamis",
        waktu: "08:00 - 10:30",
        kode: "IF310",
        matkul: "Rekayasa Perangkat Lunak",
        sks: 3,
        ruang: "Lab RPL",
        dosen: "Dr. Budi Santoso, S.T., M.Kom."
      }
    ],
    nilai: [
      { kode: "IF201", matkul: "Basis Data", sks: 3, angka: 88, huruf: "A" },
      { kode: "IF203", matkul: "Struktur Data", sks: 3, angka: 84, huruf: "A-" },
      { kode: "IF205", matkul: "Jaringan Komputer", sks: 3, angka: 86, huruf: "A" },
      { kode: "IF209", matkul: "Sistem Operasi", sks: 3, angka: 80, huruf: "B+" }
    ]
  },
  {
    npm: "G1A023002",
    password: "Kampus2026",
    name: "Aulia Rahma",
    fakultas: "Teknik",
    prodi: "Sistem Informasi",
    angkatan: "2023",
    semester: 6,
    ipk: "3.85",
    sksLulus: 110,
    sksSemesterIni: 21,
    status: "AKTIF",
    dosenPa: "Rina Marlina, S.Kom., M.MSI.",
    email: "g1a023002@student.kampus.ac.id",
    jadwal: [
      {
        hari: "Senin",
        waktu: "10:30 - 12:10",
        kode: "SI302",
        matkul: "Analisis & Perancangan Sistem",
        sks: 3,
        ruang: "Gedung B R.301",
        dosen: "Rina Marlina, S.Kom., M.MSI."
      },
      {
        hari: "Rabu",
        waktu: "08:00 - 10:30",
        kode: "SI305",
        matkul: "Manajemen Proyek TI",
        sks: 3,
        ruang: "Gedung B R.202",
        dosen: "Dedi Kurniawan, M.Kom."
      },
      {
        hari: "Jumat",
        waktu: "09:00 - 11:30",
        kode: "SI309",
        matkul: "Data Warehouse & BI",
        sks: 3,
        ruang: "Lab Sistem Informasi",
        dosen: "Nurul Hidayah, M.T."
      }
    ],
    nilai: [
      { kode: "SI202", matkul: "Pemodelan Proses Bisnis", sks: 3, angka: 90, huruf: "A" },
      { kode: "SI204", matkul: "Sistem Basis Data", sks: 3, angka: 87, huruf: "A" },
      { kode: "SI207", matkul: "Interaksi Manusia & Komputer", sks: 3, angka: 85, huruf: "A" },
      { kode: "SI211", matkul: "Tata Kelola TI", sks: 3, angka: 82, huruf: "A-" }
    ]
  }
];

// Elemen DOM
const loginView = document.getElementById("loginView");
const dashboardView = document.getElementById("dashboardView");
const form = document.getElementById("studentLoginForm");
const npmInput = document.getElementById("npm");
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("togglePassword");
const rememberCheckbox = document.getElementById("rememberNpm");
const alertBox = document.getElementById("alertBox");
const topLogoutBtn = document.getElementById("topLogoutBtn");
const dashLogoutBtn = document.getElementById("dashLogoutBtn");
const clockDisplay = document.getElementById("clockDisplay");

// Jam digital di header
function updateClock() {
  const now = new Date();
  clockDisplay.textContent = now.toLocaleString("id-ID", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
updateClock();
setInterval(updateClock, 30000);

// Isi NPM tersimpan jika dicentang sebelumnya
const savedNpm = localStorage.getItem("saved_student_npm");
if (savedNpm) {
  npmInput.value = savedNpm;
  rememberCheckbox.checked = true;
}

// Toggle lihat/sembunyikan kata sandi
togglePasswordBtn.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  togglePasswordBtn.textContent = isPassword ? "Sembunyi" : "Lihat";
});

function showAlert(type, message) {
  alertBox.className = `alert ${type}`;
  alertBox.textContent = message;
}

function clearAlert() {
  alertBox.className = "alert";
  alertBox.textContent = "";
}

// Render data mahasiswa ke Dashboard
function renderDashboard(student) {
  // Banner & Statistik
  document.getElementById("dashStatus").textContent = student.status;
  document.getElementById("dashWelcomeName").textContent = `Selamat Datang, ${student.name}`;
  document.getElementById("dashSubtitle").textContent =
    `NPM: ${student.npm} | Prodi: ${student.prodi} | Dosen PA: ${student.dosenPa}`;

  document.getElementById("dashIpk").textContent = student.ipk;
  document.getElementById("dashSks").textContent = `${student.sksLulus} SKS`;
  document.getElementById("dashSemester").textContent = `Semester ${student.semester}`;
  document.getElementById("dashCurrentSks").textContent = `${student.sksSemesterIni} SKS`;

  // Tabel Jadwal Kuliah
  const scheduleBody = document.getElementById("scheduleTableBody");
  scheduleBody.innerHTML = student.jadwal
    .map(
      (item) => `
      <tr>
        <td><strong>${item.hari}</strong></td>
        <td>${item.waktu}</td>
        <td>${item.kode}</td>
        <td>${item.matkul}</td>
        <td>${item.sks}</td>
        <td>${item.ruang}</td>
        <td>${item.dosen}</td>
      </tr>
    `
    )
    .join("");

  // Tabel Nilai / KHS
  const gradesBody = document.getElementById("gradesTableBody");
  gradesBody.innerHTML = student.nilai
    .map(
      (item) => `
      <tr>
        <td>${item.kode}</td>
        <td>${item.matkul}</td>
        <td>${item.sks}</td>
        <td>${item.angka}</td>
        <td><span class="grade-pill">${item.huruf}</span></td>
      </tr>
    `
    )
    .join("");

  // Tab Profil
  document.getElementById("profName").textContent = student.name;
  document.getElementById("profNpm").textContent = student.npm;
  document.getElementById("profFakultas").textContent = student.fakultas;
  document.getElementById("profProdi").textContent = student.prodi;
  document.getElementById("profAngkatan").textContent = student.angkatan;
  document.getElementById("profDosenPa").textContent = student.dosenPa;
  document.getElementById("profEmail").textContent = student.email;
  document.getElementById("profStatus").textContent = student.status;

  // Tukar tampilan dari Login ke Dashboard
  loginView.classList.add("hidden");
  dashboardView.classList.remove("hidden");
  topLogoutBtn.classList.remove("hidden");
}

// Proses Submit Form Login
form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearAlert();

  const npmValue = npmInput.value.trim().toUpperCase();
  const passwordValue = passwordInput.value;

  if (!npmValue) {
    showAlert("error", "NPM mahasiswa wajib diisi.");
    npmInput.focus();
    return;
  }

  if (!passwordValue) {
    showAlert("error", "Kata sandi wajib diisi.");
    passwordInput.focus();
    return;
  }

  if (rememberCheckbox.checked) {
    localStorage.setItem("saved_student_npm", npmValue);
  } else {
    localStorage.removeItem("saved_student_npm");
  }

  const matchedStudent = demoStudents.find(
    (student) =>
      student.npm === npmValue && student.password === passwordValue
  );

  if (!matchedStudent) {
    showAlert(
      "error",
      "NPM atau kata sandi tidak cocok dengan data contoh simulasi."
    );
    return;
  }

  // Simpan sesi aktif di sessionStorage
  sessionStorage.setItem("active_student_npm", matchedStudent.npm);
  passwordInput.value = "";
  renderDashboard(matchedStudent);
});

// Fungsi Logout
function handleLogout() {
  sessionStorage.removeItem("active_student_npm");
  dashboardView.classList.add("hidden");
  topLogoutBtn.classList.add("hidden");
  loginView.classList.remove("hidden");
  clearAlert();
  passwordInput.value = "";
}

topLogoutBtn.addEventListener("click", handleLogout);
dashLogoutBtn.addEventListener("click", handleLogout);

// Navigasi Tab di Dashboard
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-tab");

    tabButtons.forEach((b) => b.classList.remove("active"));
    tabContents.forEach((c) => c.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(targetId).classList.add("active");
  });
});

// Cek apakah masih ada sesi login aktif saat halaman dimuat ulang
const activeSessionNpm = sessionStorage.getItem("active_student_npm");
if (activeSessionNpm) {
  const activeStudent = demoStudents.find((s) => s.npm === activeSessionNpm);
  if (activeStudent) {
    renderDashboard(activeStudent);
  }
}