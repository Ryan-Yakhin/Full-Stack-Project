const mongoose = require("mongoose");
const Parent = require("../models/Parents");
const Student = require("../models/Student");

const populateStudents = (query) =>
  query.populate({
    path: "studentIds",
    select: "name nis classId",
    populate: {
      path: "classId",
      select: "name",
    },
  });

const validateParentData = async ({ name, studentIds }) => {
  if (typeof name !== "string" || !name.trim()) {
    return { error: "Nama orang tua wajib diisi" };
  }

  if (!Array.isArray(studentIds) || studentIds.length === 0) {
    return { error: "Pilih minimal satu siswa" };
  }

  if (!studentIds.every((id) => mongoose.isValidObjectId(id))) {
    return { error: "Data siswa tidak valid" };
  }

  const uniqueStudentIds = [...new Set(studentIds.map(String))];
  const studentCount = await Student.countDocuments({
    _id: { $in: uniqueStudentIds },
  });

  if (studentCount !== uniqueStudentIds.length) {
    return { error: "Satu atau lebih siswa tidak ditemukan" };
  }

  return { name: name.trim(), studentIds: uniqueStudentIds };
};

exports.getParents = async (req, res) => {
  try {
    const parents = await populateStudents(
      Parent.find().sort({ name: 1 })
    );

    res.json(parents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getParentById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "ID orang tua tidak valid" });
    }

    const parent = await populateStudents(Parent.findById(req.params.id));

    if (!parent) {
      return res.status(404).json({ message: "Orang tua tidak ditemukan" });
    }

    res.json(parent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createParent = async (req, res) => {
  try {
    const parentData = await validateParentData(req.body);

    if (parentData.error) {
      return res.status(400).json({ message: parentData.error });
    }

    const parent = await Parent.create(parentData);
    const result = await populateStudents(Parent.findById(parent._id));

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateParent = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "ID orang tua tidak valid" });
    }

    const parentData = await validateParentData(req.body);

    if (parentData.error) {
      return res.status(400).json({ message: parentData.error });
    }

    const parent = await populateStudents(
      Parent.findByIdAndUpdate(req.params.id, parentData, {
        new: true,
        runValidators: true,
      })
    );

    if (!parent) {
      return res.status(404).json({ message: "Orang tua tidak ditemukan" });
    }

    res.json(parent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteParent = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "ID orang tua tidak valid" });
    }

    const parent = await Parent.findByIdAndDelete(req.params.id);

    if (!parent) {
      return res.status(404).json({ message: "Orang tua tidak ditemukan" });
    }

    res.json({ message: "Orang tua berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
