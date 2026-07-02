# University Research Management System (URMS)

A comprehensive full-stack web application designed to help university faculty, research scholars, and administrators efficiently manage, track, and showcase their academic and research activities.

## 🚀 Features

* **User Authentication**: Secure login and registration using JWT.
* **Role-Based Access Control**: Different access levels for Super Admin, Faculty, Research Scholars, and Reviewers.
* **Researcher Profiles**: Detailed profiles showcasing designation, department, research interests, ORCID, Google Scholar links, and profile photos.
* **Publications Management**: Add and track journal articles, conference papers, books, and patents. Includes support for uploading full-text PDFs.
* **Grants & Projects**: Keep track of research grants and ongoing/completed projects.
* **Patents**: Record and manage filed and granted patents.
* **Cloud Storage**: Seamless integration with Cloudinary for secure storage of profile pictures and research documents.

## 🛠️ Tech Stack

### Frontend (Client)
* **React.js**: UI Library
* **Redux Toolkit**: State Management
* **React Router DOM**: Client-side routing
* **Tailwind CSS**: Utility-first styling
* **Axios**: HTTP client
* **Lucide React**: Beautiful icons

### Backend (Server)
* **Node.js & Express.js**: REST API Framework
* **MongoDB & Mongoose**: NoSQL Database & ODM
* **JSON Web Tokens (JWT)**: Authentication
* **Multer & Cloudinary**: File upload management
* **Bcrypt.js**: Password hashing

## 💻 Running the Project Locally

### Prerequisites
* [Node.js](https://nodejs.org/) installed
* [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (or local MongoDB server)
* [Cloudinary](https://cloudinary.com/) account for image/PDF uploads

### 1. Clone the repository
```bash
git clone <repository-url>
cd URMS
```

### 2. Backend Setup
Navigate into the server directory and install dependencies:
```bash
cd server
npm install
```

Create a `.env` file in the `server` directory and add the following environment variables:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal, navigate to the client directory, and install dependencies:
```bash
cd client
npm install
```

Start the React development server:
```bash
npm run dev
```

The frontend will usually be accessible at `http://localhost:5173` (if using Vite) or `http://localhost:3000` (if using Create React App). The backend runs on `http://localhost:5000`.

## 📁 Project Structure

```
URMS/
├── client/                 # React Frontend
│   ├── public/             # Static assets
│   └── src/                
│       ├── components/     # Reusable UI components
│       ├── layouts/        # Layout wrappers
│       ├── pages/          # Page components (Dashboard, Profile, Publications, etc.)
│       ├── redux/          # Redux Toolkit store, slices, and services
│       └── App.jsx         # Main application routing
└── server/                 # Node/Express Backend
    ├── config/             # DB and Cloudinary configuration
    ├── controllers/        # Route logic and handlers
    ├── middleware/         # Custom middlewares (auth, error handling)
    ├── models/             # Mongoose database schemas
    └── routes/             # API route definitions
```
### Backend (`backend/.env`)
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
NODE_ENV=development
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

```
## 🎥 Demo Video
<video controls width="100%" src="docs/videos/Screen Recording 2026-07-02 103749.mp4" title="URMS demo walkthrough"></video>

[Download video](docs/videos/Screen%20Recording%202026-07-02%20103749.mp4)

## 📝 License
This project is for educational and institutional use.
