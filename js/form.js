const form = document.querySelector("#form-kontak");
const preview = document.querySelector("#preview-form");

const formFeedback = document.querySelector("#form-feedback");

const fields = ["nama", "email", "telepon", "paket", "pesan", "setuju"].map((id) =>
  document.querySelector(`#${id}`)
);

const topikInputs = document.querySelectorAll('input[name="topik"]');

function getFieldError(field) {
  const validity = field.validity;

  if (validity.valueMissing) return "Bagian ini wajib diisi.";
  if (validity.typeMismatch) return "Format data belum sesuai.";
  if (validity.tooShort) return `Isi minimal ${field.minLength} karakter.`;
  if (validity.patternMismatch) return "Format belum sesuai contoh yang diminta.";

  return "";
}

console.log(fields);


function tampilkanError(field, pesan) {
  const error = document.querySelector(`#${field.id}-error`);

  field.setCustomValidity(pesan);
  field.setAttribute("aria-invalid", pesan ? "true" : "false");

  if (error) {
    error.textContent = pesan;
  }
}

function validasiField(field) {
  field.setCustomValidity("");

  const pesan = getFieldError(field);
  tampilkanError(field, pesan);

  return pesan === "";
}

// Validasi otomatis ketika pengguna meninggalkan field
fields.forEach((field) => {
  field.addEventListener("blur", () => {
    const valid = validasiField(field);

    if (!valid) {
      formFeedback.textContent = "Periksa kembali bagian yang ditandai.";
      formFeedback.classList.remove("success");
    }
  });
});

function tampilkanPreview() {
  const data = new FormData(form);

  preview.textContent = [
    `Nama: ${data.get("nama")}`,
    `Email: ${data.get("email")}`,
    `Telepon: ${data.get("telepon")}`,
    `Paket: ${data.get("paket")}`,
    `Waktu Kontak: ${data.get("waktu")}`,
    `Topik: ${data.get("topik")}`,
    `Pesan: ${data.get("pesan")}`,
  ].join("\n");

  formFeedback.textContent = "Form valid. Preview berhasil dibuat.";
  formFeedback.classList.add("success");
}

// Validasi kelompok pilihan topik
function validasiTopik() {
  const topikValid = Array.from(topikInputs).some((input) => input.checked);
  const topikError = document.querySelector("#topik-error");

  if (topikError) {
    topikError.textContent = topikValid
      ? ""
      : "Silakan pilih salah satu topik.";
  }

  topikInputs.forEach((input) => {
    input.setAttribute("aria-invalid", topikValid ? "false" : "true");
  });

  return topikValid;
}

// Validasi ketika pengguna meninggalkan kelompok topik
topikInputs.forEach((input) => {
  input.addEventListener("change", validasiTopik);

  input.addEventListener("blur", (event) => {
    if (!Array.from(topikInputs).includes(event.relatedTarget)) {
      validasiTopik();
    }
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const hasilValidasi = fields.map((field) => validasiField(field));
  const semuaValid = hasilValidasi.every(Boolean);

  const topikValid = validasiTopik();

  if (!semuaValid || !topikValid || !form.checkValidity()) {
    formFeedback.textContent = "Periksa kembali bagian yang ditandai.";
    formFeedback.classList.remove("success");

    form.reportValidity();
    form.querySelector(":invalid")?.focus();

    return;
  }

  tampilkanPreview();
});

const STORAGE_KEY = "kopi-nusa-preferensi-kontak";

const channelKontak = document.querySelector("#channel-kontak");
const tombolSimpan = document.querySelector("#simpan-preferensi");
const tombolHapus = document.querySelector("#hapus-preferensi");
const preferensiStatus = document.querySelector("#preferensi-status");

function simpanPreferensi() {
  const topikDipilih = document.querySelector('input[name="topik"]:checked');

  const preferensi = {
    paket: document.querySelector("#paket").value,
    topik: topikDipilih ? topikDipilih.value : "",
    channel: channelKontak.value,
    updatedAt: new Date().toISOString(),
  };

  if (!preferensi.paket || !preferensi.channel) {
    preferensiStatus.textContent = "Pilih paket dan saluran kontak terlebih dahulu.";
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(preferensi));
  preferensiStatus.textContent = "Preferensi berhasil disimpan.";
}

function muatPreferensi() {
  try {
    const tersimpan = localStorage.getItem(STORAGE_KEY);

    if (!tersimpan) return;

    const preferensi = JSON.parse(tersimpan);

    document.querySelector("#paket").value = preferensi.paket ?? "";

    const topik = document.querySelector(
      `input[name="topik"][value="${preferensi.topik}"]`
    );

    if (topik) {
      topik.checked = true;
    }

    channelKontak.value = preferensi.channel ?? "";

    preferensiStatus.textContent = "Preferensi berhasil dimuat.";
  } catch (error) {
    console.warn("Preferensi tidak valid.", error);
    localStorage.removeItem(STORAGE_KEY);
    preferensiStatus.textContent = "Data preferensi rusak dan telah dihapus.";
  }
}

function hapusPreferensi() {
  localStorage.removeItem(STORAGE_KEY);

  document.querySelector("#paket").value = "";

  topikInputs.forEach((input) => {
    input.checked = false;
  });

  channelKontak.value = "";

  preferensiStatus.textContent = "Preferensi berhasil dihapus.";
}

tombolSimpan.addEventListener("click", simpanPreferensi);
tombolHapus.addEventListener("click", hapusPreferensi);

muatPreferensi();
