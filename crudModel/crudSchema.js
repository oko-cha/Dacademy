
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// ─── Student Enrollment Schema ────────────────────────────────

const crudSchema = new mongoose.Schema({
  schoolId: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true,
    min: 10,
    max: 99
  },
  images: {
    profilePhoto: String
  },
  courses: {
    type: [String],
    required: true,
    enum: [
      'computer_science',
      'business_admin',
      'mechanical_eng',
      'law',
      'medicine',
      'arts'
    ]
  }
}, { timestamps: true });

// ─── User Login Schema ────────────────────────────────────────

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  }
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Compare password on login
userSchema.methods.comparePassword = async function (entered) {
  return await bcrypt.compare(entered, this.password);
};

// ─── Exports ──────────────────────────────────────────────────

module.exports.CrudModel = mongoose.model('crudCollection', crudSchema);
module.exports.UserModel = mongoose.model('userCollection', userSchema);