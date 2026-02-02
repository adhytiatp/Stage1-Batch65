async function loadNavbar() {
  const placeholder = document.getElementById("navbar-placeholder");
  const isInViews = window.location.pathname.includes("views");

  const response = await fetch(
    isInViews ? "../components/navbar.html" : "./components/navbar.html",
  );
  const html = await response.text();
  placeholder.innerHTML = html;

  const rootPath = isInViews ? "../" : "./";

  document.getElementById("nav-logo-link").href = `${rootPath}index.html`;
  document.getElementById("nav-logo-img").src =
    `${rootPath}Public/Images/dumbways.png`;
  document.getElementById("nav-home").href = `${rootPath}index.html`;
  document.getElementById("nav-project").href = isInViews
    ? "my-project.html"
    : "views/my-project.html";
  document.getElementById("nav-contact").href = isInViews
    ? "form.html"
    : "views/form.html";

  const path = window.location.pathname;
  if (path.includes("my-project.html")) {
    document
      .getElementById("nav-project")
      .classList.add("text-danger", "active");
  } else if (path.includes("form.html")) {
  } else if (path.includes("add-project.html")) {
  } else if (path.includes("edit-project.html")) {
  } else {
    document.getElementById("nav-home").classList.add("text-danger", "active");
  }
}

loadNavbar();
