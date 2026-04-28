# Chatbot Backend API

A Node.js + Express backend for a chatbot API using MongoDB and Mongoose.

## Setup

1. Install dependencies:

   ```
   npm install
   ```

2. Make sure MongoDB is running locally on default port (27017).

3. Start the server:

   ```
   npm start
   ```

   For development with auto-restart:

   ```
   npm run dev
   ```

## API Endpoints

- `GET /api/chat` - Retrieve all chat messages
- `POST /api/chat` - Add a new chat message

  Body: `{ "text": "Your message here" }`

## Environment Variables

- `MONGO_URI`: MongoDB connection string (default: mongodb://localhost:27017/chatbot)
- `PORT`: Server port (default: 5000)
