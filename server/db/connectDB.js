import mongoose from 'mongoose'

const MONGODB_URI = process.env.MONGO_URL

if (!MONGODB_URI) {
  throw new Error(
    'Please define the MONGO_URL environment variable inside .env or docker-compose.yml'
  )
}

export const connectDB = async () => {
  try {
    console.log('MONGO_URL:', MONGODB_URI)
    console.log('Attempting to connect to MongoDB...')
    const conn = await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    })
    console.log(`MongoDB Connected: ${conn.connection.host}`)
  } catch (error) {
    console.log("Error connecting to MongoDB:", error.message)
    process.exit(1)
  }
}