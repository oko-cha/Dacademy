// const mongoose = require('mongoose');

// const crudSchema = new mongoose.Schema({
//   images: {
//     profilePhoto:    String,
//     schoolId:        String,
//     ageVerification: String
//   },
//   course: {
//     type: String,
//     required: true,
//     enum: [
//       'Introduction to Biology',
//       'Algebra & Functions',
//       'English Composition',
//       'Computer Basics'
//     ]
//   }
// }, { timestamps: true });

// module.exports = mongoose.model('crudCollection', crudSchema);


const mongoose = require('mongoose');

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

module.exports = mongoose.model('crudCollection', crudSchema);