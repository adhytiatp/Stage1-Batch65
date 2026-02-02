// Function untuk me-render data (masih menggunakan loop sederhana untuk kejelasan)
function renderData(data) {
  const container = document.getElementById("contents");
  if (!container) return;

  // Array Method: Map untuk render list pesan (jika ada fitur list pesan di bawah form)
  // Untuk saat ini, fungsi ini opsional tergantung HTML Anda.
}

// Higher Order Function Concept:
// Fungsi wrapper untuk validasi sebelum mengirim data
function validateAndSubmit(event, submitCallback) {
  event.preventDefault();

  const formData = {
    name: document.getElementById("inputName").value,
    email: document.getElementById("inputEmail").value,
    phone: document.getElementById("inputPhone").value,
    subject: document.getElementById("selectSubject").value,
    message: document.getElementById("inputMessage").value,
  };

  // Validasi sederhana menggunakan Object.values dan .some()
  const isFormEmpty = Object.values(formData).some((value) => value === "");

  if (isFormEmpty) {
    return alert("Semua field harus diisi!");
  }

  // Jika valid, jalankan callback function
  submitCallback(formData);
}

// Fungsi utama yang dipanggil oleh onsubmit di HTML
function submitData(event) {
  // Memanggil wrapper dengan callback logika pengiriman email
  validateAndSubmit(event, (data) => {
    const emailReceiver = "adhytiahirasawa@gmail.com";

    // Template literals for cleaner string concat
    const mailToLink = document.createElement("a");
    mailToLink.href = `mailto:${emailReceiver}?subject=${data.subject}&body=Halo, nama saya ${data.name}.%0D%0A${data.message}.%0D%0ASilahkan hubungi saya di nomor ${data.phone}`;

    mailToLink.click();

    // Optional: Reset form after submit
    document.getElementById("contactForm").reset();
  });
}
