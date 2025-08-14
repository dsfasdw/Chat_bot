import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';

dotenv.config();

const DB_NAME = process.env.MYSQL_DATABASE || 'barangay_alert';

// Function to create database if it doesn't exist
const initializeDatabase = async () => {
    const connection = await mysql.createConnection({
        host: process.env.MYSQL_HOST || 'localhost',
        user: process.env.MYSQL_USER || 'root',
        password: process.env.MYSQL_PASSWORD || ''
    });

    try {
        await connection.query(`CREATE DATABASE IF NOT EXISTS ${DB_NAME}`);
        console.log(`Database ${DB_NAME} is ready`);
    } catch (error) {
        console.error('Error creating database:', error);
        throw error;
    } finally {
        await connection.end();
    }
};

// Create Sequelize instance
const sequelize = new Sequelize(DB_NAME, 
    process.env.MYSQL_USER || 'root',
    process.env.MYSQL_PASSWORD || '',
    {
        host: process.env.MYSQL_HOST || 'localhost',
        dialect: 'mysql',
        logging: process.env.NODE_ENV === 'development' ? console.log : false
    }
);

export const connectMySQL = async () => {
    try {
        // Create database if it doesn't exist
        await initializeDatabase();
        
        // Connect to the database
        await sequelize.authenticate();
        console.log('MySQL connection established successfully');
    } catch (error) {
        console.error('MySQL connection error:', error);
        process.exit(1);
    }
};

export default sequelize; 