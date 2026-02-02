// Ambil data projects global
let projectsData = JSON.parse(localStorage.getItem("projects")) || [];

// Fitur Edit
function editProject(index) {
  sessionStorage.setItem("editProjectIndex", index);
  window.location.href = "edit-project.html";
}

// Fitur Delete
function deleteProject(index) {
  let projects = JSON.parse(localStorage.getItem("projects")) || [];
  if (confirm("Yakin ingin menghapus project ini?")) {
    projects.splice(index, 1);
    localStorage.setItem("projects", JSON.stringify(projects));
    // Jika fungsi renderProjects ada di file yang sama (my-project.js), panggil:
    location.reload();
  }
}
