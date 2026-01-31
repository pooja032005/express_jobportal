import db from "../Db/db.js";

// Apply
export const applyJob = async (req, res) => {
  try {
    await db.execute(
      "INSERT INTO applications (user_id,job_id) VALUES (?,?)",
      [req.user.id, req.params.jobId]
    );

    res.json({ msg: "Applied Successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
};

// My Applications
export const myApps = async (req, res) => {
  try {
    const [apps] = await db.execute(
      `SELECT jobs.title, jobs.company, applications.status
       FROM applications
       JOIN jobs ON applications.job_id = jobs.id
       WHERE applications.user_id=?`,
      [req.user.id]
    );

    res.json(apps);
  } catch (err) {
    res.status(500).json(err);
  }
};
