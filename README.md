# Spotify Clone - Full Stack MERN Application

A modern, responsive Spotify clone built with React, Node.js, Express, and MongoDB. This project features user authentication, music streaming, and a full-featured music player.

## 🚀 Features

- **User Authentication**: Secure Login and Registration with JWT.
- **Music Playback**: Persistent music player with play/pause, volume control, and progress tracking.
- **Search**: Advanced search functionality to find songs and artists.
- **Upload**: Administrators can upload their own tracks (ImageKit integration).
- **Responsive Design**: Seamless experience across desktop and mobile devices.
- **Dynamic UI**: Modern animations and glassmorphic design inspired by the actual Spotify interface.

## 🛠️ Tech Stack

### Frontend
- **React**: UI library.
- **Vite**: Ultra-fast build tool.
- **React Router**: Client-side routing.
- **Axios**: HTTP client for API requests.
- **Lucide React**: Beautiful icons.
- **CSS3 Professional Styling**: Modern, Spotify-like aesthetics.

### Backend
- **Node.js**: Runtime environment.
- **Express**: Web framework.
- **MongoDB**: NoSQL database for structured data.
- **Mongoose**: ODM for MongoDB.
- **JWT**: Token-based authentication.
- **ImageKit**: Cloud storage for images and audio files.
- **Multer**: Middleware for handling file uploads.

## ⚙️ Environment Variables

To run this project, you will need to add the following environment variables to your `.env` file in the root directory:

```env
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Jatzz26/spotify-backend.git
   cd spotify-backend
   ```

2. **Install Backend Dependencies:**
   ```bash
   npm install
   ```

3. **Install Frontend Dependencies:**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Running the Application:**
   - Run backend (from root): `npm run dev`
   - Run frontend (from /frontend): `npm run dev`

## 📂 Project Structure

```text
spotify-backend/
├── frontend/             # React (Vite) Frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── context/      # Auth and Player context
│   │   ├── pages/        # Application pages
│   │   └── App.jsx       # Main application routing
├── src/                  # Express Backend
│   ├── controllers/      # Route handlers
│   ├── db/               # Database connection
│   ├── models/           # Mongoose schemas
│   ├── routes/           # Express routes
│   └── app.js            # Express application setup
└── server.js             # Entry point
```

## 📄 License
This project is licensed under the ISC License.

---
Created with ❤️ by Jatin Pathak (Jatzz26)
