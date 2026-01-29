let projects = [];

function addProject(event) {
  event.preventDefault();

  let name = document.getElementById("projectName").value;
  let startDate = document.getElementById("startDate").value;
  let endDate = document.getElementById("endDate").value;
  let description = document.getElementById("description").value;
  let imageInput = document.getElementById("uploadImage");

  let image = "";
  if (imageInput.files && imageInput.files[0]) {
    image = URL.createObjectURL(imageInput.files[0]);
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

  if (startDate > endDate) {
    return alert("Finish date cannot be less than start date!");
  }

  let start = new Date(startDate);
  let end = new Date(endDate);
  let diffTime = Math.abs(end - start);
  let diffInMs = end - start;
  let diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  let diffInMonths = Math.floor(diffInDays / 30);
  let diffInYears = Math.floor(diffInMonths / 12);

  let duration = "";
  if (diffInYears > 0) {
    duration = `${diffInYears} years`;
  } else if (diffInMonths > 0) {
    duration = `${diffInMonths} months`;
  } else {
    duration = `${diffInDays} days`;
  }

  let project = {
    name,
    duration,
    description,
    technologies,
    image,
  };

  projects.push(project);
  renderProjects();
}

function renderProjects() {
  let container = document.getElementById("project-list");
  container.innerHTML = "";

  projects.forEach((data, index) => {
    container.innerHTML += `
        <div class="project-card shadow-sm rounded bg-white" style="width: 300px; overflow: hidden; border: 1px solid #ddd;">
            <div class="project-image">
                <img src="${data.image}" alt="Project Image" style="width: 100%; height: 200px; object-fit: cover;">
            </div>
            <div class="project-content p-3">
                <h3 class="fw-bold fs-5 mb-1"><a href="project-detail.html" class="text-decoration-none text-dark">${data.name}</a></h3>
                <p class="duration small text-muted mb-3">durasi : ${data.duration}</p>
                
                <p class="description small mb-3" style="text-align: justify;">
                    ${data.description}
                </p>

                <div class="tech-icons fs-4 mb-3 text-secondary d-flex gap-2">
                    ${data.technologies.join("")}
                </div>

                <div class="project-buttons d-flex gap-2">
                    <button class="btn btn-dark btn-sm flex-fill fw-bold">edit</button>
                    <button class="btn btn-danger btn-sm flex-fill fw-bold">delete</button>
                </div>
            </div>
        </div>
        `;
  });
}
