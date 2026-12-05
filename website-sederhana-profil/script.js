// Menampilkan tahun berjalan secara otomatis pada footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Menangani formulir sederhana ketika pengunjung menekan tombol Submit.
const contactForm = document.getElementById("contactForm");
const visitorName = document.getElementById("visitorName");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
  // Mencegah browser memuat ulang halaman saat form dikirim.
  event.preventDefault();

  const name = visitorName.value.trim();

  if (name === "") {
    formMessage.textContent = "Nama belum diisi.";
    return;
  }

  formMessage.textContent = `Terima kasih sudah berkunjung, ${name}!`;
  contactForm.reset();
});
