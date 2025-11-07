const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const StudentController = require('../controllers/StudentController');

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Serve images statically
router.use('/uploads', express.static(path.join(__dirname, '../uploads')));

router.get('/', (req, res) => res.redirect('/student')); // ✅ Default route
// CRUD routes
router.get('/student', StudentController.index);
router.get('/student/create', StudentController.create);
router.post('/student/create', upload.single('image'), StudentController.store);
router.get('/student/:id/edit', StudentController.edit);
router.post('/student/:id/edit', upload.single('image'), StudentController.update);
router.post('/student/:id/delete', StudentController.destroy);

module.exports = router;
