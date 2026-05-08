import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email artıq mövcuddur" });

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({ name, email, password: hash, role });
    res.json({ user, token: generateToken(user) });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "Tapılmadı" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: "Şifrə səhvdir" });

    res.json({ user, token: generateToken(user) });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};