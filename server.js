const express = require("express");
const app = express();
const path = require("path");
const hbs = require("hbs");
const multer = require("multer");
const { Pool } = require("pg");
const session = require("express-session");
const flash = require("connect-flash");
const authController = require("./controllers/authController");

const port = 5000;

const pool = new Pool({
  user: "postgres",
  password: "killerji123",
  host: "localhost",
  database: "b65-personal-web",
  port: 5432,
});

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

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use("/assets", express.static(path.join(__dirname, "assets")));
app.use(
  session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 1000 * 60 * 60 * 24 }, // 1 hari
  }),
);
app.use(flash());

app.use((req, res, next) => {
  res.locals.isLogin = req.session.isLogin;
  res.locals.user = req.session.user;
  res.locals.messages = req.flash();
  next();
});

// Helper HBS
hbs.registerHelper("eq", function (a, b) {
  return a === b;
});

// Helper untuk menghitung durasi proyek
function getDuration(start, end) {
  let sDate = new Date(start);
  let eDate = new Date(end);
  let duration = eDate - sDate;

  let monthDuration = Math.floor(duration / (1000 * 3600 * 24 * 30));
  if (monthDuration > 0) return monthDuration + " bulan";

  let dayDuration = Math.floor(duration / (1000 * 3600 * 24));
  return dayDuration + " hari";
}

// Middleware Authentication
function checkAuth(req, res, next) {
  if (!req.session.isLogin) {
    req.flash("danger", "Silakan login terlebih dahulu!");
    return res.redirect("/login");
  }
  next();
}

// --- ROUTES ---

// Home & Contact
app.get("/", (req, res) => res.render("home"));
app.get("/form", (req, res) => res.render("form"));

// Authentication Routes
app.get("/register", authController.renderRegister);
app.post("/register", (req, res) =>
  authController.handleRegister(req, res, pool),
);

app.get("/login", authController.renderLogin);
app.post("/login", (req, res) => authController.handleLogin(req, res, pool));

app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/login");
});

// Project Management
app.get("/my-project", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM projects ORDER BY id DESC");
    const projects = result.rows.map((project) => {
      return {
        ...project,
        duration: getDuration(project.start_date, project.end_date),
        technologies: {
          nodeJs: project.technologies[0],
          reactJs: project.technologies[1],
          nextJs: project.technologies[2],
          typeScript: project.technologies[3],
        },
      };
    });
    res.render("my-project", { projects });
  } catch (err) {
    console.error(err);
    res.send("Gagal memuat data project");
  }
});

app.get("/add-project", checkAuth, (req, res) => res.render("add-project"));

app.post(
  "/add-project",
  checkAuth,
  upload.single("image"),
  async (req, res) => {
    try {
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
      const imagePath = `/assets/images/${req.file.filename}`;
      const techArray = [
        nodeJs === "on",
        reactJs === "on",
        nextJs === "on",
        typeScript === "on",
      ];

      await pool.query(
        "INSERT INTO projects (name, start_date, end_date, description, technologies, image) VALUES ($1, $2, $3, $4, $5, $6)",
        [projectName, startDate, endDate, description, techArray, imagePath],
      );

      res.redirect("/my-project");
    } catch (err) {
      console.error(err);
      res.send("Gagal menambahkan project");
    }
  },
);

app.get("/edit-project/:id", checkAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM projects WHERE id = $1", [
      id,
    ]);
    if (result.rows.length === 0) return res.redirect("/my-project");

    const project = result.rows[0];
    project.projectName = project.name;
    project.startDate = new Date(project.start_date)
      .toISOString()
      .split("T")[0];
    project.endDate = new Date(project.end_date).toISOString().split("T")[0];
    project.technologies = {
      nodeJs: project.technologies[0],
      reactJs: project.technologies[1],
      nextJs: project.technologies[2],
      typeScript: project.technologies[3],
    };

    res.render("edit-project", { project });
  } catch (err) {
    console.error(err);
    res.send("Gagal mengambil data");
  }
});

app.post(
  "/edit-project/:id",
  checkAuth,
  upload.single("image"),
  async (req, res) => {
    try {
      const { id } = req.params;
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
      const techArray = [
        nodeJs === "on",
        reactJs === "on",
        nextJs === "on",
        typeScript === "on",
      ];

      let query, values;
      if (req.file) {
        const imagePath = `/assets/images/${req.file.filename}`;
        query =
          "UPDATE projects SET name=$1, start_date=$2, end_date=$3, description=$4, technologies=$5, image=$6 WHERE id=$7";
        values = [
          projectName,
          startDate,
          endDate,
          description,
          techArray,
          imagePath,
          id,
        ];
      } else {
        query =
          "UPDATE projects SET name=$1, start_date=$2, end_date=$3, description=$4, technologies=$5 WHERE id=$6";
        values = [projectName, startDate, endDate, description, techArray, id];
      }

      await pool.query(query, values);
      res.redirect("/my-project");
    } catch (err) {
      console.error(err);
      res.send("Gagal update data");
    }
  },
);

app.get("/delete-project/:id", checkAuth, async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM projects WHERE id = $1", [id]);
    res.redirect("/my-project");
  } catch (err) {
    console.error(err);
    res.send("Gagal menghapus data");
  }
});

app.get("/project-detail/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM projects WHERE id = $1", [
      id,
    ]);
    if (result.rows.length === 0) return res.redirect("/my-project");

    const project = result.rows[0];
    project.projectName = project.name;
    project.duration = getDuration(project.start_date, project.end_date);
    project.startDate = new Date(project.start_date).toDateString();
    project.endDate = new Date(project.end_date).toDateString();

    project.nodeJs = project.technologies[0];
    project.reactJs = project.technologies[1];
    project.nextJs = project.technologies[2];
    project.typeScript = project.technologies[3];

    res.render("project-detail", { project });
  } catch (err) {
    console.error(err);
    res.send("Gagal memuat detail project");
  }
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
