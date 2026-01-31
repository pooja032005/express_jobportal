import db from "../Db/db.js";

const table = "users";

class UserModel {
  static async createUserModel({ name, email, password, role }) {
    const sql = `
      INSERT INTO ${table}
      (name,email,password,role)
      VALUES (?,?,?,?)
    `;

    const [result] = await db.execute(sql, [
      name,
      email,
      password,
      role,
    ]);

    return result.insertId;
  }

  static async getUserByEmailModel(email) {
    const sql = `SELECT * FROM ${table} WHERE email=?`;

    const [rows] = await db.execute(sql, [email]);

    return rows[0];
  }

  static async getAllUsersModel() {
    const sql = `SELECT id,name,email,role FROM ${table}`;

    const [rows] = await db.execute(sql);

    return rows;
  }

  static async deleteUserModel(id) {
    const sql = `DELETE FROM ${table} WHERE id=?`;

    const [del] = await db.execute(sql, [id]);

    return del.affectedRows;
  }
}

export default UserModel;
