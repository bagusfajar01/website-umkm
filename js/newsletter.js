const formNewsletter = document.querySelector("#form-newsletter");
const kategoriNewsletter = document.querySelector("#kategori-newsletter");
const setujuNewsletter = document.querySelector("#setuju-newsletter");
const statusNewsletter = document.querySelector("#newsletter-status");

const NEWSLETTER_KEY = "kopi-nusa-preferensi-newsletter";

function simpanNewsletter() {
  if (!formNewsletter.checkValidity()) {
    formNewsletter.reportValidity();
    return;
  }

  const preferensi = {
    kategori: kategoriNewsletter.value,
    setuju: setujuNewsletter.checked,
    updatedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(preferensi));
    statusNewsletter.textContent = "Preferensi newsletter berhasil disimpan.";
  } catch (error) {
    statusNewsletter.textContent = "Preferensi gagal disimpan.";
    console.error("Gagal menyimpan preferensi newsletter.", error);
  }
}

function muatNewsletter() {
  try {
    const tersimpan = localStorage.getItem(NEWSLETTER_KEY);

    if (!tersimpan) return;

    const preferensi = JSON.parse(tersimpan);

    kategoriNewsletter.value = preferensi.kategori ?? "";
    setujuNewsletter.checked = preferensi.setuju === true;

    statusNewsletter.textContent = "Preferensi newsletter berhasil dimuat.";
  } catch (error) {
    localStorage.removeItem(NEWSLETTER_KEY);
    statusNewsletter.textContent = "Data newsletter tidak valid dan telah dihapus.";
    console.warn("Data newsletter tidak valid.", error);
  }
}

formNewsletter.addEventListener("submit", (event) => {
  event.preventDefault();
  simpanNewsletter();
});

muatNewsletter();