const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { Property } = require('./src/models');

// Load env vars
dotenv.config();

const staticImages = [
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267', // Modern apartment
    'https://images.unsplash.com/photo-1502672260266-1c1c2950a590', // Minimalist bedroom
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9', // Luxury mansion
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750', // Modern architecture
    'https://images.unsplash.com/photo-1449844908441-8829872d2607', // Cabin
    'https://images.unsplash.com/photo-1587061949409-02df41d5e562', // Cabin interior
    'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2', // Beach house
    'https://images.unsplash.com/photo-1510798831971-661eb04b3739', // Balcony
    'https://images.unsplash.com/photo-1518780664697-55e3ad937233', // Cozy house
    'https://images.unsplash.com/photo-1484154218962-a197022b5858', // Kitchen
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6', // Villa pool
    'https://images.unsplash.com/photo-1494526585095-c41746248156', // Suburb house
    'https://images.unsplash.com/photo-1570129477492-45c003edd2be', // Large house
    'https://images.unsplash.com/photo-1568605114967-8130f3a36994', // House exterior
    'https://images.unsplash.com/photo-1524813686514-a57563d77965', // Contemporary house
];

const updatePropertyImages = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected...');

        const properties = await Property.find();
        
        let count = 0;
        for (const property of properties) {
            // Pick a static image deterministically or randomly (but statically saved)
            const randomImage = staticImages[count % staticImages.length];
            
            property.coverImage = randomImage;
            property.image = randomImage;
            
            await property.save();
            count++;
        }

        console.log(`Successfully assigned static images to ${count} properties!`);
        process.exit();
    } catch (error) {
        console.error('Error updating properties:', error);
        process.exit(1);
    }
};

updatePropertyImages();
