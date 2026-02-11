const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error('Please define the MONGODB_URI environment variable');
    process.exit(1);
}

const productSchema = new mongoose.Schema({
    id: { type: String, required: true }, // Ensure ID is passed to DB
    title: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    image: { type: String, required: true },
    description: { type: String },
    stock: { type: Number, default: 0 },
    condition: { type: String, default: 'new' },
    colors: [{ type: String }],
    sizes: [{ type: String }],
    rating: { type: Number, default: 4.5 },
    isLimited: { type: Boolean, default: false }
}, { timestamps: true });

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

async function seedDatabase() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected.');

        const jsonPath = path.join(__dirname, 'fake-project', 'products.json');
        console.log(`Reading data from ${jsonPath}...`);

        const rawData = fs.readFileSync(jsonPath, 'utf8');
        const products = JSON.parse(rawData);

        console.log(`Found ${products.length} products to import.`);

        // Batch insert for performance
        const BATCH_SIZE = 1000;
        let totalInserted = 0;

        // Optional: Clear existing products
        // console.log('Clearing existing products...');
        // await Product.deleteMany({});

        for (let i = 0; i < products.length; i += BATCH_SIZE) {
            const batch = products.slice(i, i + BATCH_SIZE).map(p => ({
                ...p,
                // Make sure to remove 'id' if you want Mongo to generate _id, 
                // or keep it if you handled it in Schema. Schema above doesn't have 'id', only _id default.
                // We'll let Mongo generate _id and map 'id' to nothing or just ignore it.
            }));

            await Product.insertMany(batch);
            totalInserted += batch.length;
            process.stdout.write(`\rInserted ${totalInserted} / ${products.length} products...`);
        }

        console.log('\n✅ Import completed successfully!');

    } catch (error) {
        if (error.writeErrors) {
            console.error('\n❌ Write Errors:', error.writeErrors.slice(0, 5)); // Show first 5
        }
        console.error('\n❌ Error seeding database:', error.message);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected from MongoDB.');
    }
}

seedDatabase();
