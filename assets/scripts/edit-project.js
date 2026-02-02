// Inisialisasi Data
const editIndex = sessionStorage.getItem("editProjectIndex");
let projects = JSON.parse(localStorage.getItem("projects")) || [];
const data = projects[editIndex];

// Autofill: Isi form secara otomatis saat halaman dibuka
document.addEventListener("DOMContentLoaded", () => {
  if (data && editIndex !== null) {
    document.getElementById("projectName").value = data.name;
    document.getElementById("startDate").value = data.startDate;
    document.getElementById("endDate").value = data.endDate;
    document.getElementById("description").value = data.description;

    if (data.techStack) {
      data.techStack.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.checked = true;
      });
    }
  } else {
    alert("Data project tidak ditemukan!");
    window.location.href = "my-project.html";
  }
});

// 3. Fungsi Update
function updateProject(event) {
  event.preventDefault();

  const name = document.getElementById("projectName").value;
  const startDate = document.getElementById("startDate").value;
  const endDate = document.getElementById("endDate").value;
  const description = document.getElementById("description").value;
  const imageInput = document.getElementById("uploadImage");

  const techKeys = ["nodeJs", "nextJs", "reactJs", "typeScript"];
  const selectedTechs = techKeys.filter((id) => {
    const el = document.getElementById(id);
    return el ? el.checked : false;
  });
  const techIcons = selectedTechs.map((id) => getTechIcon(id));

  handleImageUpload(imageInput, (imageUrl) => {
    // LOGIKA PENTING: Jika tidak upload gambar baru, gunakan gambar lama (data.image)
    const finalImage = imageInput.files.length > 0 ? imageUrl : data.image;

    // Update data di index yang sedang diedit
    projects[editIndex] = {
      name,
      startDate,
      endDate,
      duration: calculateDuration(startDate, endDate),
      description,
      technologies: techIcons,
      techStack: selectedTechs,
      image: finalImage,
    };

    localStorage.setItem("projects", JSON.stringify(projects));
    sessionStorage.removeItem("editProjectIndex");

    alert("Project berhasil diperbarui!");
    window.location.href = "my-project.html";
  });
}

// Helper Functions
const getTechIcon = (techName) => {
  const icons = {
    nodeJs: '<i class="fa-brands fa-node-js"></i>',
    nextJs: '<i class="fa-brands fa-react"></i>',
    reactJs: '<i class="fa-brands fa-react"></i>',
    typeScript: '<i class="fa-brands fa-js"></i>',
  };
  return icons[techName] || "";
};

function calculateDuration(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays < 30
    ? `${diffDays} hari`
    : `${Math.floor(diffDays / 30)} bulan`;
}

function handleImageUpload(inputElement, callback) {
  if (inputElement.files && inputElement.files[0]) {
    const reader = new FileReader();
    reader.onloadend = () => callback(reader.result);
    reader.readAsDataURL(inputElement.files[0]);
  } else {
    callback(null);
  }
}
