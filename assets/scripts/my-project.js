// Ambil data awal
let projects = JSON.parse(localStorage.getItem("projects")) || [];

// Fungsi Render dengan Logika Filter
function renderProjects(filterKeys = []) {
  const container = document.getElementById("project-list");
  if (!container) return;

  let filteredData = projects;

  // Jika ada filter yang diceklis
  if (filterKeys.length > 0) {
    filteredData = projects.filter((project) =>
      filterKeys.some(
        (key) => project.techStack && project.techStack.includes(key),
      ),
    );
  }

  if (filteredData.length === 0) {
    container.innerHTML = `<div class="text-center w-100 py-5"><p class="text-muted">Project tidak ditemukan.</p></div>`;
    return;
  }

  container.innerHTML = filteredData
    .map(
      (project, index) => `
    <div class="col-md-6 col-xl-4">
      <div class="card h-100 shadow-sm border-0">
        <img src="${project.image}" class="card-img-top" style="height: 180px; object-fit: cover;">
        <div class="card-body d-flex flex-column">
          <h6 class="fw-bold mb-1">
            <a href="project-detail.html?id=${index}" class="text-decoration-none text-dark">${project.name}</a>
          </h6>
          <p class="text-muted mb-2" style="font-size: 12px;">Durasi: ${project.duration}</p>
          <p class="card-text small text-secondary mb-3">${project.description.substring(0, 80)}...</p>
          <div class="d-flex gap-2 fs-5 mb-3 text-secondary">
            ${project.technologies.join("")}
          </div>
          <div class="btn-action-group mt-auto d-flex gap-2">
            <button class="btn btn-dark btn-sm flex-fill" onclick="editProject(${index})">Edit</button>
            <button class="btn btn-danger btn-sm flex-fill" onclick="deleteProject(${index})">Delete</button>
          </div>
        </div>
      </div>
    </div>
  `,
    )
    .join("");
}

// 3. Listener Real-time
document.addEventListener("change", (e) => {
  if (e.target.closest("#filter-tech-group")) {
    const checkedFilters = Array.from(
      document.querySelectorAll("#filter-tech-group input:checked"),
    ).map((cb) => cb.value);

    renderProjects(checkedFilters);
  }
});

function resetFilter() {
  document
    .querySelectorAll("#filter-tech-group input")
    .forEach((cb) => (cb.checked = false));
  renderProjects();
}

// Jalankan render pertama kali saat halaman dibuka
renderProjects();
