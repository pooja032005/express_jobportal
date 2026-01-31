import db from "../Db/db.js";

// Create Job
export const createJob = async (req, res) => {
  const { title, company, location, salary, skills } = req.body;
  try {
    const [result] = await db.execute(
      "INSERT INTO jobs (title, company, location, salary, skills, user_id) VALUES (?, ?, ?, ?, ?, ?)",
      [title, company, location, salary, skills, req.user.id]
    );
    res.status(201).json({ msg: "Job created", jobId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get All Jobs
export const getJobs = async (req, res) => {
  try {
    const [jobs] = await db.execute(
      "SELECT jobs.*, users.name FROM jobs JOIN users ON jobs.user_id=users.id"
    );
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Job
export const updateJob = async (req, res) => {
  const { id } = req.params;
  const { title, company, location, salary, skills } = req.body;
  try {
    const [result] = await db.execute(
      "UPDATE jobs SET title=?, company=?, location=?, salary=?, skills=? WHERE id=?",
      [title, company, location, salary, skills, id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ msg: "Job not found" });
    }
    res.json({ msg: "Job updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete Job
export const deleteJob = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.execute("DELETE FROM jobs WHERE id=?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ msg: "Job not found" });
    }
    res.json({ msg: "Job deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
