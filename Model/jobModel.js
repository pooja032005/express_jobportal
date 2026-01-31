import db from "../config/db.js";
const tableName = "jobs";
class JobModel {
  static async create({ title, company, location, salary, skills, user_id }) {
    const sql = `INSERT INTO ${tableName} (title, company, location, salary, skills, user_id) VALUES (?, ?, ?, ?, ?, ?)`;
    const [result] = [title, company, location, salary, skills, user_id];
    return result.insertId;
  }
  static async getAllJobs() {
    const sql = `SELECT jobs.*, users.name FROM ${tableName} JOIN users ON jobs.user_id=users.id`;
    const [rows] = await db.execute(sql);
    return rows;
  } 
  static async update(id, data) {
  const fields = [];
  const values = [];
  for (let key in data) {
    fields.push(`${key}=?`);
    values.push(data[key]);
  }
  const sql = `UPDATE jobs SET ${fields.join(", ")} WHERE id=?`;
  values.push(id);
  const [res] = await db.execute(sql, values);
  return res.affectedRows;
}

    static async deleteJob(id) {
    const sql = `DELETE FROM ${tableName} WHERE id=?`;
    const [del] = await db.execute(sql, [id]);
    return del.affectedRows;
  }
}
export default JobModel;