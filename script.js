// script.js

let data = JSON.parse(localStorage.getItem("pip")) || [];

let siswaTemp = {};

/* =========================
   HALAMAN AWAL
========================= */

showPage("rekap");

render();

/* =========================
   LOGIN
========================= */

function login() {

  let u = document.getElementById("username").value;

  let p = document.getElementById("password").value;

  if (u === "admin" && p === "12344321") {

    document.getElementById("loginPage").style.display = "none";

    document.getElementById("app").style.display = "block";

    render();

  } else {

    alert("Username atau Password salah");

  }

}

/* =========================
   LOGOUT
========================= */

function logout() {

  location.reload();

}

/* =========================
   SHOW PAGE
========================= */

function showPage(id) {

  document
    .querySelectorAll(".page")
    .forEach(p => p.classList.remove("active"));

  document
    .getElementById(id)
    .classList.add("active");

}

/* =========================
   NEXT KE ORTU
========================= */

function nextOrtu() {

  siswaTemp.nama =
    document.getElementById("nama").value;

  siswaTemp.tempat =
    document.getElementById("tempat").value;

  siswaTemp.tanggal =
    document.getElementById("tanggal").value;

  siswaTemp.jk =
    document.getElementById("jk").value;

  showPage("ortu");

}

/* =========================
   FORMAT RUPIAH
========================= */

function formatInputRupiah(el) {

  let angka =
    el.value.replace(/[^0-9]/g, '');

  if (!angka) {

    el.value = "";

    return;

  }

  el.value =
    "Rp" +
    parseInt(angka)
    .toLocaleString("id-ID");

}

/* =========================
   AMBIL ANGKA
========================= */

function ambilAngka(rp) {

  return parseInt(
    rp.replace(/[^0-9]/g, '')
  ) || 0;

}

/* =========================
   BASE64
========================= */

function convertToBase64(file) {

  return new Promise((resolve, reject) => {

    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onload = () => resolve(reader.result);

    reader.onerror = error => reject(error);

  });

}

/* =========================
   HITUNG STATUS
========================= */

function hitungStatus(perkapita) {

  if (perkapita <= 750000) {

    return "Layak";

  } else {

    return "Tidak Layak";

  }

}

/* =========================
   SIMPAN DATA
========================= */

async function simpan() {

  let gajiAyah =
    ambilAngka(
      document.getElementById("gajiAyah").value
    );

  let gajiIbu =
    ambilAngka(
      document.getElementById("gajiIbu").value
    );

  let anak =
    parseInt(
      document.getElementById("anak").value
    ) || 1;

  let kerjaAyah =
    document.getElementById("kerjaAyah").value;

  let kerjaIbu =
    document.getElementById("kerjaIbu").value;

  let jumlahKeluarga =
    anak + 2;

  let total =
    gajiAyah + gajiIbu;

  let perkapita =
    total / jumlahKeluarga;

  let kkFile =
    document.getElementById("KK").files[0];

  let sktmFile =
    document.getElementById("sktm").files[0];

  let kkBase64 =
    kkFile
      ? await convertToBase64(kkFile)
      : "";

  let sktmBase64 =
    sktmFile
      ? await convertToBase64(sktmFile)
      : "";

  let status =
    hitungStatus(perkapita);

  data.push({

    ...siswaTemp,

    ayah:
      document.getElementById("ayah").value,

    ibu:
      document.getElementById("ibu").value,

    kerjaAyah,

    kerjaIbu,

    gajiAyah:
      document.getElementById("gajiAyah").value,

    gajiIbu:
      document.getElementById("gajiIbu").value,

    anak,

    jumlahKeluarga,

    totalPenghasilan: total,

    perkapita,

    status,

    kk: kkBase64,

    sktm: sktmBase64

  });

  localStorage.setItem(
    "pip",
    JSON.stringify(data)
  );

  resetForm();

  render();

  showPage("rekap");

  alert("Data berhasil disimpan");

}

/* =========================
   RESET FORM
========================= */

function resetForm() {

  document.getElementById("nama").value = "";

  document.getElementById("tempat").value = "";

  document.getElementById("tanggal").value = "";

  document.getElementById("jk").selectedIndex = 0;

  document.getElementById("ayah").value = "";

  document.getElementById("ibu").value = "";

  document.getElementById("kerjaAyah").selectedIndex = 0;

  document.getElementById("kerjaIbu").selectedIndex = 0;

  document.getElementById("gajiAyah").value = "";

  document.getElementById("gajiIbu").value = "";

  document.getElementById("anak").value = "";

  document.getElementById("KK").value = "";

  document.getElementById("sktm").value = "";

  siswaTemp = {};

}

/* =========================
   RENDER DATA
========================= */

function render() {

  let table =
    document.getElementById("tableData");

  table.innerHTML = "";

  if (data.length === 0) {

    table.innerHTML = `

      <tr>

        <td colspan="16">
          Belum ada data
        </td>

      </tr>

    `;

    return;

  }

  let sortedData =
    [...data].sort((a, b) =>
      a.nama.localeCompare(b.nama)
    );

  sortedData.forEach((d, i) => {

    let tanggalLahir =
      d.tanggal
        ? new Date(d.tanggal)
          .toLocaleDateString("id-ID")
        : "-";

    let originalIndex =
      data.indexOf(d);

    table.innerHTML += `

      <tr>

        <td>${i + 1}</td>

        <td>${d.nama}</td>

        <td>
          ${d.tempat}, ${tanggalLahir}
        </td>

        <td>${d.jk}</td>

        <td>${d.ayah}</td>

        <td>${d.kerjaAyah}</td>

        <td>${d.gajiAyah}</td>

        <td>${d.ibu}</td>

        <td>${d.kerjaIbu}</td>

        <td>${d.gajiIbu}</td>

        <td>${d.anak}</td>

        <td>
          ${d.kk
            ? `<img
                src="${d.kk}"
                class="thumb"
                onclick="zoomImage('${d.kk}')"
              >`
            : '-'}
        </td>

        <td>
          ${d.sktm
            ? `<img
                src="${d.sktm}"
                class="thumb"
                onclick="zoomImage('${d.sktm}')"
              >`
            : '-'}
        </td>

        <td>${d.status}</td>

        <td>
          Rp${Math.round(d.perkapita)
            .toLocaleString("id-ID")}
        </td>

        <td>

          <button onclick="hapus(${originalIndex})">
            Hapus
          </button>

        </td>

      </tr>

    `;

  });

}

/* =========================
   HAPUS DATA
========================= */

function hapus(i) {

  if (confirm("Hapus data ini?")) {

    data.splice(i, 1);

    localStorage.setItem(
      "pip",
      JSON.stringify(data)
    );

    render();

  }

}

/* =========================
   ZOOM GAMBAR
========================= */

function zoomImage(src) {

  document.getElementById("imageModal").style.display =
    "block";

  document.getElementById("modalImage").src =
    src;

}

function closeModal() {

  document.getElementById("imageModal").style.display =
    "none";

}

/* =========================
   EXPORT PDF
========================= */

function exportPDF() {

  const { jsPDF } =
    window.jspdf;

  const doc =
    new jsPDF();

  let sortedData =
    [...data].sort((a, b) =>
      a.nama.localeCompare(b.nama)
    );

  let y = 20;

  doc.setFontSize(16);

  doc.text(
    "Rekap Data PIP",
    14,
    15
  );

  sortedData.forEach((d, i) => {

    if (y > 220) {

      doc.addPage();

      y = 20;

    }

    doc.setFontSize(11);

    doc.text(
      `${i + 1}. ${d.nama}`,
      14,
      y
    );

    doc.text(
      `JK : ${d.jk}`,
      14,
      y + 6
    );

    doc.text(
      `Status : ${d.status}`,
      14,
      y + 12
    );

    /* =========================
       GAMBAR KK 10x10
    ========================= */

    if (d.kk) {

      doc.text(
        "KK",
        80,
        y - 2
      );

      doc.addImage(
        d.kk,
        'JPEG',
        80,
        y,
        35,
        35
      );

    }

    /* =========================
       GAMBAR SKTM 10x10
    ========================= */

    if (d.sktm) {

      doc.text(
        "SKTM",
        135,
        y - 2
      );

      doc.addImage(
        d.sktm,
        'JPEG',
        135,
        y,
        35,
        35
      );

    }

    y += 50;

  });

  doc.save(
    "rekap-data-pip.pdf"
  );

}