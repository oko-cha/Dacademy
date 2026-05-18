const express = require('express');
const router = express.Router();
const { CrudModel, UserModel } = require('../crudModel/crudSchema'); // ✅ both models
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });

// ─── General Routes ───────────────────────────────────────────

router.get('/', (req, res) => {
    res.render('index');
});

router.get('/about', (req, res) => {
    res.render('about');
});

router.get('/services', (req, res) => {
    res.render('services');
});

router.get('/register', (req, res) => {
    res.render('register');
});

// ─── Login Routes ─────────────────────────────────────────────

router.get('/login', (req, res) => {
    res.render('login', { error: null, formData: {} });
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.render('login', {
                error: 'No account found with that email.',
                formData: { email }
            });
        }

        // Compare password using schema method
        const match = await user.comparePassword(password);
        if (!match) {
            return res.render('login', {
                error: 'Incorrect password. Please try again.',
                formData: { email }
            });
        }

        // ✅ Login success — redirect to profile
        res.redirect('/profile');

    } catch (err) {
        console.error(err);
        res.render('login', {
            error: 'Something went wrong. Please try again.',
            formData: req.body
        });
    }
});

// ─── Profile Route ────────────────────────────────────────────

router.get('/profile', async (req, res) => {
    try {
        const student = await CrudModel.findOne().sort({ createdAt: -1 });
        if (!student) return res.redirect('/admin/dashboard');

        res.render('profile', {
            student: {
                schoolId:     student.schoolId,
                age:          student.age,
                profilePhoto: student.images.profilePhoto,
                courses:      student.courses
            }
        });
    } catch (err) {
        console.error(err);
        res.redirect('/admin/dashboard');
    }
});

// ─── Dashboard Routes ─────────────────────────────────────────

router.get('/admin/dashboard', (req, res) => {
    res.render('dashboard', { error: null, formData: {} });
});

router.post('/admin/dashboard', upload.single('profilePhoto'), async (req, res) => {
    try {
        const courses = Array.isArray(req.body.courses)
            ? req.body.courses
            : [req.body.courses];

        const entry = new CrudModel({
            schoolId: req.body.schoolId,
            age:      req.body.age,
            images: {
                profilePhoto: req.file?.filename
            },
            courses: courses
        });

        await entry.save();
        res.redirect('/profile');

    } catch (err) {
        console.error(err);
        res.render('dashboard', {
            error: 'Registration failed. Please check your details and try again.',
            formData: req.body
        });
    }
});

// ─── 404 ──────────────────────────────────────────────────────

router.use((req, res) => {
    res.status(404).render('404');
});

module.exports = router;