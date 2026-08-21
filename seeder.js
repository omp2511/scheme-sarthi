const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const User = require('./models/User');
const Scheme = require('./models/Scheme');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
    try {
        // Clear existing data
        await Scheme.deleteMany();
        await User.deleteMany();

        // Create Admin User
        const adminUser = await User.create({
            name: 'System Administrator',
            email: 'admin@gmail.com',
            password: 'admin123',
            role: 'admin'
        });

        console.log('Admin user created!');

        // Read and import schemes from JSON
        const schemesData = JSON.parse(
            fs.readFileSync(path.join(__dirname, '../client/public/all-schemes.json'), 'utf-8')
        );

        const sampleSchemes = schemesData.schemes.map((scheme) => {
            return { ...scheme };
        });

        await Scheme.insertMany(sampleSchemes);

        console.log('Schemes data imported!');
        process.exit();
    } catch (error) {
        console.error(`Error with data import: ${error.message}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Scheme.deleteMany();
        await User.deleteMany();

        console.log('Data destroyed!');
        process.exit();
    } catch (error) {
        console.error(`Error with data destruction: ${error.message}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
