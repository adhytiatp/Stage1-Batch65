// controllers/projectController.js
function getDuration(start, end) {
  let sDate = new Date(start);
  let eDate = new Date(end);
  let duration = eDate - sDate;
  let monthDuration = Math.floor(duration / (1000 * 3600 * 24 * 30));
  if (monthDuration > 0) return monthDuration + " bulan";
  let dayDuration = Math.floor(duration / (1000 * 3600 * 24));
  return dayDuration + " hari";
}

const renderMyProject = async (req, res, pool) => {
  try {
    const result = await pool.query("SELECT * FROM projects ORDER BY id DESC");
    const projects = result.rows.map((project) => ({
      ...project,
      projectName: project.name,
      duration: getDuration(project.start_date, project.end_date),
      technologies: {
        nodeJs: project.technologies[0],
        reactJs: project.technologies[1],
        nextJs: project.technologies[2],
        typeScript: project.technologies[3],
      },
    }));
    res.render("my-project", { projects });
  } catch (err) {
    console.error(err);
    res.send("Server Error");
  }
};

const handleAddProject = async (req, res, pool) => {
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
    const imagePath = req.file ? `/public/images/${req.file.filename}` : "";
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
    res.send("Gagal menambah data");
  }
};

const renderEditProject = async (req, res, pool) => {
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
    res.send("Data tidak ditemukan");
  }
};

const handleEditProject = async (req, res, pool) => {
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
      const imagePath = `/public/images/${req.file.filename}`;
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
};

const handleDeleteProject = async (req, res, pool) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM projects WHERE id = $1", [id]);
    res.redirect("/my-project");
  } catch (err) {
    console.error(err);
    res.send("Gagal menghapus");
  }
};

const renderProjectDetail = async (req, res, pool) => {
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
    res.send("Detail tidak ditemukan");
  }
};

module.exports = {
  renderMyProject,
  handleAddProject,
  renderEditProject,
  handleEditProject,
  handleDeleteProject,
  renderProjectDetail,
};
