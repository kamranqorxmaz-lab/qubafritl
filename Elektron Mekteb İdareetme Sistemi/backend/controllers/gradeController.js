import Grade from "../models/Grade.js";

export const createGrade = async (req, res) => {
  const grade = await Grade.create({
    ...req.body,
    teacher: req.user.id
  });
  res.json(grade);
};

export const getGrades = async (req, res) => {
  const grades = await Grade.find()
    .populate("student", "name")
    .populate("teacher", "name");
  res.json(grades);
};

export const getMyGrades = async (req, res) => {
  const grades = await Grade.find({ student: req.user.id });
  res.json(grades);
};