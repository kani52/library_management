const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    Name: {
        type: String
    },
    Email: {
        type: String,
        unique: true
    },
    Password: {
        type: String
    },
    ReservedBooks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'ReserveDetails' }]
});

// Check if the model already exists before defining it
const User = mongoose.models.User || mongoose.model('User', userSchema);

module.exports = User;
