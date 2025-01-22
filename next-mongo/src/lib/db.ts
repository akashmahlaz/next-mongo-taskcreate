import { MongoClient } from 'mongodb';


const uri = process.env.MONGODB_URI || '';
const client = new MongoClient(uri);

export const connectToDatabase = async () => {
    try {
        await client.connect();
        console.log('Connected to MongoDB');
        return client.db('next-mongo');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        throw error;
    }
};

export const closeDatabaseConnection = async () => {
    await client.close();
    console.log('Disconnected from MongoDB');
};