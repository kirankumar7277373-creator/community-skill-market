# Community Skill Marketplace

A MERN Stack web application where community members can register, offer skills, search local services, book providers, review completed work, chat in real time, and manage the platform through an admin dashboard.

## Tech Stack

- MongoDB + Mongoose
- Express.js
- React.js + Vite
- Node.js
- JWT Authentication
- Socket.IO real-time chat

## Quick Start

First install Node.js from `https://nodejs.org` and MongoDB Community Server from `https://www.mongodb.com/try/download/community`, then open this folder in VS Code.

Backend:

```bash
cd server
npm install
copy .env.example .env
npm run dev
```

Frontend:

```bash
cd client
npm install
npm run dev
```

Update `server/.env` with your MongoDB connection string and JWT secret.

If `npm` is not recognized, install Node.js and reopen VS Code or Command Prompt.

## Download/Submission

Use the complete project folder `community-skill-marketplace` or the zip file created in the `outputs` folder.

## Features

- User registration and login
- User profile management
- Add and search skills
- Book a service
- Ratings and reviews
- Real-time chat
- Admin dashboard
