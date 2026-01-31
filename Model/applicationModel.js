import db from "../Db/db.js";

const table = "applications";

class ApplicationModel {
  // CREATE Application
  static async applyJobModel({ user_id, job_id }) {
    const sql = `
      INSERT INTO ${table} (user_id, job_id) VALUES (?,?)`;
    const [result] = await db.execute(sql, [
      user_id,
      job_id,
    ]);

    return result.insertId;
  }

  // READ User Applications
  static async getUserApplicationsModel(user_id) {
    const sql = `
      SELECT a.id, j.title, j.company, a.status
      FROM ${table} a JOIN jobs j ON a.job_id = j.id WHERE a.user_id = ?`;
    const [rows] = await db.execute(sql, [user_id]);

    return rows;
  }

  // UPDATE Application Status
  static async updateStatusModel(id, { status }) {
    const sql = `
      UPDATE ${table} SET status=? WHERE id=?`;
    const [update] = await db.execute(sql, [status, id]);
    return update.affectedRows;
  }
  // DELETE Application
  static async deleteApplicationModel(id) {
    const sql = `DELETE FROM ${table} WHERE id=?`;
    const [del] = await db.execute(sql, [id]);
    return del.affectedRows;
  }
}
export default ApplicationModel;
