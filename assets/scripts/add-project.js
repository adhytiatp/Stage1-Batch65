function addProject(event) {
  event.preventDefault();

  const name = document.getElementById("projectName").value;
  const startDate = document.getElementById("startDate").value;
  const endDate = document.getElementById("endDate").value;
  const description = document.getElementById("description").value;
  const imageInput = document.getElementById("uploadImage");

  const techKeys = ["nodeJs", "nextJs", "reactJs", "typeScript"];
  const selectedTechs = techKeys.filter(
    (id) => document.getElementById(id).checked,
  );
  const techIcons = selectedTechs.map((id) => getTechIcon(id));

  handleImageUpload(imageInput, (imageUrl) => {
    let projects = JSON.parse(localStorage.getItem("projects")) || [];

    // Susun data baru
    const newProject = {
      name,
      startDate,
      endDate,
      duration: calculateDuration(startDate, endDate),
      description,
      technologies: techIcons,
      techStack: selectedTechs,
      image: imageUrl || "https://placehold.co/600x400",
    };

    projects.push(newProject);
    localStorage.setItem("projects", JSON.stringify(projects));

    alert("Project baru berhasil ditambahkan!");
    window.location.href = "my-project.html";
  });
}

// Tambahkan Helper Functions di bawah agar tidak error "undefined"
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
