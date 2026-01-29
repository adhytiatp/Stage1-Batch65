let temporaryData = [];

function renderData() {
  const container = document.getElementById("contents");
  if (!container) return;

  container.innerHTML = "";

  temporaryData.forEach((item) => {
    container.innerHTML += `
            <div class="card shadow-sm border-0 p-3 mb-3" style="width: 100%; max-width: 300px; border-radius: 15px; background-color: #dce0e4;">
                <div class="card-body">
                    <h5 class="fw-bold mb-1">${item.name}</h5>
                    <p class="text-danger small fw-bold mb-2">${item.subject}</p>
                    <p class="mb-3" style="font-size: 14px; color: #333;">"${item.message}"</p>
                    <hr>
                    <p class="small text-muted mb-0">${item.email}</p>
                </div>
            </div>`;
  });
}

function submitData(event) {
  event.preventDefault();

  const name = document.getElementById("inputName").value;
  const email = document.getElementById("inputEmail").value;
  const phone = document.getElementById("inputPhone").value;
  const subject = document.getElementById("selectSubject").value;
  const message = document.getElementById("inputMessage").value;

  if (!name || !email || !phone || !subject || !message) {
    return alert("Semua field harus diisi!");
  }

  const emailReceiver = "adhytiahirasawa@gmail.com";
  const a = document.createElement("a");
  a.href = `mailto:${emailReceiver}?subject=${subject}&body=Halo, nama saya ${name}. %0D%0A${message}. %0D%0ASilahkan hubungi saya di nomor ${phone}`;
  a.click();
}
