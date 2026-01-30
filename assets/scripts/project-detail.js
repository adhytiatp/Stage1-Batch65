document.addEventListener("DOMContentLoaded", function () {
  // Ambil ID dari URL
  const urlParams = new URLSearchParams(window.location.search);
  const projectId = urlParams.get("id");

  // Ambil data projects dari LocalStorage
  const projects = JSON.parse(localStorage.getItem("projects"));

  // Cek apakah ID valid dan data ada
  if (projectId !== null && projects[projectId]) {
    const data = projects[projectId];

    // Masukkan data ke dalam elemen HTML
    document.getElementById("detail-title").innerText = data.name;
    document.getElementById("detail-image").src = data.image;
    document.getElementById("detail-date").innerText =
      `${data.startDate} - ${data.endDate}`;
    document.getElementById("detail-duration").innerText = data.duration;
    document.getElementById("detail-description").innerText = data.description;

    // Render technologies icons
    const techContainer = document.getElementById("detail-tech");
    techContainer.innerHTML = data.technologies.join(" ");
  } else {
    // Jika project tidak ditemukan
    document.querySelector(".container").innerHTML =
      "<h2 class='text-center mt-5'>Project not found!</h2>";
  }
});
