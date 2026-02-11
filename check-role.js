const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error('No MONGODB_URI');
    process.exit(1);
}

// Define minimal generic schema to avoid conflicts
const userSchema = new mongoose.Schema({
    email: { type: String, unique: true },
    role: { type: String, default: 'user' },
}, { strict: false });

// Use existing model if available to avoid OverwriteModelError, or create new
const User = mongoose.models.User || mongoose.model('User', userSchema);

async function checkUser() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to DB');

        const email = 'onlinestore7188@gmail.com';
        const user = await User.findOne({ email });

        if (!user) {
            console.log(`User ${email} not found.`);
        } else {
            console.log(`User found: ${user.email}`);
            console.log(`Role: '${user.role}'`);
        }
    } catch (e) {
        console.error(e);
    } finally {
        await mongoose.disconnect();
    }
}

checkUser();
