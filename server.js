const express = require("express");
const app = express();
const path = require("path");
const hbs = require("hbs");
const multer = require("multer");
const { Pool } = require("pg");
const session = require("express-session");
const flash = require("connect-flash");

// Import Controllers
const authController = require("./controllers/authController");
const projectController = require("./controllers/projectController");

const port = 5000;

// Konfigurasi Database
const pool = new Pool({
  user: "postgres",
  password: "killerji123",
  host: "localhost",
  database: "b65-personal-web",
  port: 5432,
});

// Konfigurasi Multer (Simpan ke public/images)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/images");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage: storage });

// View Engine & Static Files
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));
hbs.registerPartials(path.join(__dirname, "views/partials"));
hbs.registerHelper("eq", function (a, b) {
  return a === b;
});

app.use(express.urlencoded({ extended: false }));
app.use("/assets", express.static(path.join(__dirname, "assets")));
app.use("/public", express.static(path.join(__dirname, "public")));

// Session & Flash
app.use(
  session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 1000 * 60 * 60 * 24 },
  }),
);
app.use(flash());

// Global Middleware
app.use((req, res, next) => {
  res.locals.isLogin = req.session.isLogin;
  res.locals.user = req.session.user;
  res.locals.messages = req.flash();
  next();
});

// Middleware Proteksi
function checkAuth(req, res, next) {
  if (!req.session.isLogin) return res.redirect("/login");
  next();
}

app.use(express.urlencoded({ extended: false }));

// --- ROUTES ---
app.get("/", (req, res) => res.render("home"));
app.get("/form", (req, res) => res.render("form"));

// Project Routes
app.get("/my-project", (req, res) =>
  projectController.renderMyProject(req, res, pool),
);
app.get("/add-project", checkAuth, (req, res) => res.render("add-project"));
app.post("/add-project", checkAuth, upload.single("image"), (req, res) =>
  projectController.handleAddProject(req, res, pool),
);
app.get("/edit-project/:id", checkAuth, (req, res) =>
  projectController.renderEditProject(req, res, pool),
);
app.post("/edit-project/:id", checkAuth, upload.single("image"), (req, res) =>
  projectController.handleEditProject(req, res, pool),
);
app.get("/delete-project/:id", checkAuth, (req, res) =>
  projectController.handleDeleteProject(req, res, pool),
);
app.get("/project-detail/:id", (req, res) =>
  projectController.renderProjectDetail(req, res, pool),
);

// Auth Routes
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

app.listen(port, () =>
  console.log(`Server running on http://localhost:${port}`),
);
