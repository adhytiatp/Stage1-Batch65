const bcrypt = require("bcrypt");

const renderRegister = (req, res) => {
  res.render("register");
};

const handleRegister = async (req, res, pool) => {
  try {
    const { name, email, password } = req.body;
    // Cek apakah email sudah ada
    const checkEmail = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email],
    );
    if (checkEmail.rows.length > 0) {
      req.flash("danger", "Email sudah terdaftar!");
      return res.redirect("/register");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3)",
      [name, email, hashedPassword],
    );

    req.flash("success", "Registrasi berhasil! Silahkan login.");
    res.redirect("/login");
  } catch (err) {
    console.error(err);
    req.flash("danger", "Gagal Register");
    res.redirect("/register");
  }
};

const renderLogin = (req, res) => {
  res.render("login");
};

const handleLogin = async (req, res, pool) => {
  try {
    const { email, password } = req.body;
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);

    if (result.rows.length === 0) {
      req.flash("danger", "Email tidak ditemukan!");
      return res.redirect("/login");
    }

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      req.flash("danger", "Password salah!");
      return res.redirect("/login");
    }

    // Set Session
    req.session.isLogin = true;
    req.session.user = {
      id: user.id,
      name: user.name,
      email: user.email,
    };

    req.flash("success", `Selamat datang, ${user.name}!`);
    res.redirect("/");
  } catch (err) {
    console.error(err);
    req.flash("danger", "System Error");
    res.redirect("/login");
  }
};

const handleLogout = (req, res) => {
  req.session.destroy();
  res.redirect("/login");
};

// JANGAN LUPA EXPORT
module.exports = {
  renderRegister,
  handleRegister,
  renderLogin,
  handleLogin,
  handleLogout,
};
