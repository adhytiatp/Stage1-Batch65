const express = require("express");
const app = express();
const path = require("path");
const hbs = require("hbs");
const multer = require("multer");

const port = 5000;
let projects = [];

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "assets/images");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage: storage });

app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));
hbs.registerPartials(path.join(__dirname, "views/partials"));

app.use(express.urlencoded({ extended: false }));
app.use("/assets", express.static(path.join(__dirname, "assets")));

function getDuration(start, end) {
  let sDate = new Date(start);
  let eDate = new Date(end);
  let duration = eDate - sDate;

  let monthDuration = Math.floor(duration / (1000 * 3600 * 24 * 30));
  if (monthDuration > 0) return `${monthDuration} bulan`;

  let dayDuration = Math.floor(duration / (1000 * 3600 * 24));
  return `${dayDuration} hari`;
}

app.get("/", (req, res) => {
  res.render("home");
});

app.get("/my-project", (req, res) => {
  res.render("my-project", { projects });
});

app.get("/add-project", (req, res) => {
  res.render("add-project");
});

app.post("/add-project", upload.single("image"), (req, res) => {
  const {
    projectName,
    startDate,
    endDate,
    description,
    nodeJs,
    reactJs,
    nextJs,
    typeScript,
  } = req.body;

  const imagePath = req.file
    ? `/assets/images/${req.file.filename}`
    : "/assets/images/dumbways.png";

  const newProject = {
    id: Date.now().toString(),
    name: projectName,
    startDate,
    endDate,
    description,
    duration: getDuration(startDate, endDate),
    image: imagePath,
    technologies: {
      nodeJs: nodeJs === "on",
      reactJs: reactJs === "on",
      nextJs: nextJs === "on",
      typeScript: typeScript === "on",
    },
  };

  projects.unshift(newProject);
  res.redirect("/my-project");
});

app.get("/delete-project/:id", (req, res) => {
  const { id } = req.params;
  projects = projects.filter((project) => project.id !== id);
  res.redirect("/my-project");
});

app.get("/project-detail/:id", (req, res) => {
  const { id } = req.params;
  const project = projects.find((p) => p.id === id);
  res.render("project-detail", { project });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
