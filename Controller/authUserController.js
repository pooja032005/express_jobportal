import db from "../Db/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Register
export const register = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const [users] = await db.execute(
      "SELECT id FROM users WHERE email=?",
      [email]
    );

    if (users.length > 0) {
      return res.status(400).json({ msg: "User exists" });
    }

    const hash = await bcrypt.hash(password, 10);

    await db.execute(
      "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)",
      [name, email, hash, role]
    );

    res.json({ msg: "Registered Successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
};

// Login
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const [users] = await db.execute(
      "SELECT * FROM users WHERE email=?",
      [email]
    );

    if (users.length === 0)
      return res.status(400).json({ msg: "Invalid" });

    const user = users[0];

    const match = await bcrypt.compare(password, user.password);

    if (!match) return res.status(400).json({ msg: "Invalid" });

    const token = jwt.sign(
      { user: { id: user.id, role: user.role } },
      process.env.JWT_TOKEN,
      { expiresIn: process.env.JWT_EXP || "1d" }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json(err);
  }
};
