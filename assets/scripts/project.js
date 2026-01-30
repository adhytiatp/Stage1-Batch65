let projects = JSON.parse(localStorage.getItem("projects")) || [];

renderProjects();

function addProject(event) {
  event.preventDefault();

  let name = document.getElementById("projectName").value;
  let startDate = document.getElementById("startDate").value;
  let endDate = document.getElementById("endDate").value;
  let description = document.getElementById("description").value;
  let imageInput = document.getElementById("uploadImage");

  if (startDate > endDate) {
    return alert("Tanggal selesai tidak boleh lebih kecil dari tanggal mulai!");
  }

  let start = new Date(startDate);
  let end = new Date(endDate);

  let options = { year: "numeric", month: "long", day: "numeric" };
  let startStr = start.toLocaleDateString("id-ID", options);
  let endStr = end.toLocaleDateString("id-ID", options);

  let diffTime = Math.abs(end - start);
  let diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  let duration = "";
  if (diffDays < 30) {
    duration = diffDays + " hari";
  } else {
    let months = Math.floor(diffDays / 30);
    let days = diffDays % 30;
    duration = days > 0 ? `${months} bulan ${days} hari` : `${months} bulan`;
  }

  let technologies = [];
  if (document.getElementById("nodeJs").checked)
    technologies.push('<i class="fa-brands fa-node-js"></i>');
  if (document.getElementById("nextJs").checked)
    technologies.push('<i class="fa-brands fa-react"></i>');
  if (document.getElementById("reactJs").checked)
    technologies.push('<i class="fa-brands fa-react"></i>');
  if (document.getElementById("typeScript").checked)
    technologies.push('<i class="fa-brands fa-js"></i>');

  let image = "";

  if (imageInput.files && imageInput.files[0]) {
    const reader = new FileReader();
    reader.onloadend = function () {
      image = reader.result;

      let project = {
        name,
        startDate: startStr,
        endDate: endStr,
        duration,
        description,
        technologies,
        image,
      };

      projects.push(project);
      saveAndRender();

      document.querySelector("form").reset();
    };
    reader.readAsDataURL(imageInput.files[0]);
  } else {
    let project = {
      name,
      startDate: startStr,
      endDate: endStr,
      duration,
      description,
      technologies,
      image: "https://placehold.co/600x400",
    };
    projects.push(project);
    saveAndRender();
    document.querySelector("form").reset();
  }
}

function deleteProject(index) {
  let confirmDelete = confirm("Apakah anda yakin ingin menghapus project ini?");

  if (confirmDelete) {
    projects.splice(index, 1);
    saveAndRender();
  }
}

function editProject(index) {
  alert("Fitur Edit untuk project ke-" + (index + 1) + " belum diaktifkan.");
}

function saveAndRender() {
  localStorage.setItem("projects", JSON.stringify(projects));
  renderProjects();
}

function renderProjects() {
  let container = document.getElementById("project-list");
  if (!container) return;

  container.innerHTML = "";

  projects.forEach((data, index) => {
    container.innerHTML += `
        <div class="project-card shadow-sm rounded bg-white" style="width: 300px; overflow: hidden; border: 1px solid #ddd;">
            <div class="project-image">
                <img src="${data.image}" alt="Project Image" style="width: 100%; height: 200px; object-fit: cover;">
            </div>
            <div class="project-content p-3">
                <h3 class="fw-bold fs-5 mb-1">
                    <a href="project-detail.html?id=${index}" class="text-decoration-none text-dark">${data.name}</a>
                </h3>
                <p class="duration small text-muted mb-3">durasi : ${data.duration}</p>
                
                <p class="description small mb-3" style="text-align: justify; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">
                    ${data.description}
                </p>

                <div class="tech-icons fs-4 mb-3 text-secondary d-flex gap-2">
                    ${data.technologies.join("")}
                </div>

                <div class="project-buttons d-flex gap-2">
                    <button class="btn btn-dark btn-sm flex-fill fw-bold" onclick="editProject(${index})">edit</button>
                    <button class="btn btn-danger btn-sm flex-fill fw-bold" onclick="deleteProject(${index})">delete</button>
                </div>
            </div>
        </div>
        `;
  });
}
