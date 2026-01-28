// Temporary array
let temporaryData = [];

function renderData() {
    const container = document.getElementById("contents");
    if (!container) return;

    container.innerHTML = "";

    // Using arrays for temporary data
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

    const newData = {
        name: document.getElementById("inputName").value,
        email: document.getElementById("inputEmail").value,
        phone: document.getElementById("inputPhone").value,
        subject: document.getElementById("selectSubject").value,
        message: document.getElementById("inputMessage").value
    };

    // Insert data into a temporary array
    temporaryData.push(newData);

    document.getElementById("contactForm").reset();
    renderData(); 
}