// server/models/User.js
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  googleId: {
    type: String,
    // We don't require it because a user might sign up with email/password instead
  },
  displayName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, // Each email must be unique
  },
  password: {
    type: String,
    // Not required because a user might sign up with Google
  },
  role: {
    type: String,
    enum: ['End User', 'Support Agent', 'Admin'], // Defines the possible roles
    default: 'End User', // Sets the default role for new users
  },
  bio: {
    type: String,
    default: '', // Optional bio field
  },
  avatar: {
    type: String,
    default: '', // Optional avatar URL field
  },
  // You can add more fields here later, like a profile picture URL
}, {
  timestamps: true // Automatically adds 'createdAt' and 'updatedAt' fields
});

module.exports = mongoose.model('User', UserSchema);