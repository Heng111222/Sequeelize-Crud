const Student = require('../model/Student');
const path = require('path');
const fs = require('fs');

// -----------------------------
// LIST all students
// -----------------------------
exports.index = async (req, res) => {
  try {
    const students = await Student.findAll({ order: [['id', 'DESC']] });
    res.render('student/index', { students });
  } catch (err) {
    console.error('Error fetching students:', err);
    res.status(500).send('Error fetching students');
  }
};

// -----------------------------
// SHOW create student form
// -----------------------------
exports.create = (req, res) => {
  res.render('student/create');
};

// -----------------------------
// HANDLE create student
// -----------------------------
exports.store = async (req, res) => {
  try {
    const { name, sex, age, address, dob, email } = req.body;

    // Handle uploaded image
    const image = req.file
      ? `/uploads/${req.file.filename}` // simpler & safer path
      : null;

    await Student.create({ image, name, sex, age, address, dob, email });
    res.redirect('/student');
  } catch (err) {
    console.error('Error creating student:', err);
    res.status(500).send('Error creating student: ' + err.message);
  }
};

// -----------------------------
// SHOW single student by ID
// -----------------------------
exports.show = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).send('Student not found');
    res.render('student/show', { student });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// -----------------------------
// SHOW edit form
// -----------------------------
exports.edit = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).send('Student not found');
    res.render('student/edit', { student });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// -----------------------------
// HANDLE update student
// -----------------------------
exports.update = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).send('Student not found');

    const { name, sex, age, address, dob, email } = req.body;

    // If new image uploaded, replace the old one
    if (req.file) {
      // Remove old image if exists
      if (student.image && fs.existsSync(path.join(__dirname, '..', student.image))) {
        fs.unlinkSync(path.join(__dirname, '..', student.image));
      }
      student.image = `/uploads/${req.file.filename}`;
    }

    // Update fields
    Object.assign(student, { name, sex, age, address, dob, email });
    await student.save();

    res.redirect('/student');
  } catch (err) {
    console.error('Error updating student:', err);
    res.status(500).send('Error updating student: ' + err.message);
  }
};

// -----------------------------
// HANDLE delete student
// -----------------------------
exports.destroy = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).send('Student not found');

    // Delete image from folder if exists
    if (student.image && fs.existsSync(path.join(__dirname, '..', student.image))) {
      fs.unlinkSync(path.join(__dirname, '..', student.image));
    }

    await student.destroy();
    res.redirect('/');
  } catch (err) {
    console.error('Error deleting student:', err);
    res.status(500).send('Error deleting student: ' + err.message);
  }
};
