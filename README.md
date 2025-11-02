# Full-Stack JavaScript Project

A complete full-stack JavaScript application featuring:
- **Backend API** with Express.js
- **Frontend** integration with fetch API
- **External API** integration (Weather data)
- **Machine Learning** model training with TensorFlow.js

## Features

### 1. Backend API (`server.js`)
Three endpoints that return JSON data:
- **`GET /api/projects`** - Returns a list of projects with details
- **`GET /api/stats`** - Returns developer statistics
- **`GET /api/weather?city=CITY_NAME`** - Fetches weather data from external API (wttr.in)

### 2. Frontend Integration
- **Projects Page** - Fetches and displays project data from the backend
- **Stats Dashboard** - Shows developer statistics from the backend API
- **Weather Dashboard** - Displays real-time weather data from external API

### 3. Additional Features
- Machine Learning model training with TensorFlow.js
- Interactive accuracy visualization with Chart.js
- Client-side routing (SPA)
- Responsive design with dark theme

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Usage

### Navigate the Application
- **Home** - Overview of the application features
- **Train Model** - Interactive ML model training
- **Projects** - Backend API data display (click "Load Projects" and "Load Stats")
- **Weather** - External weather API (enter a city name and click "Get Weather")
- **About** - Project information

### API Endpoints Examples

**Test endpoints directly:**
- http://localhost:3000/api/projects
- http://localhost:3000/api/stats
- http://localhost:3000/api/weather?city=London
- http://localhost:3000/api/weather?city=NewYork

## Technologies Used

- **Backend:** Node.js, Express.js
- **Frontend:** Vanilla JavaScript, HTML5, CSS3
- **Machine Learning:** TensorFlow.js
- **Data Visualization:** Chart.js
- **External API:** wttr.in (free weather API)

## Project Structure

```
JavaScriptProject/
├── index.html          # Frontend application
├── server.js           # Backend Express server
├── package.json        # Project dependencies
└── README.md          # This file
```

## Notes

- The weather API (wttr.in) doesn't require an API key
- All backend endpoints are prefixed with `/api/`
- The application runs on port 3000 by default
- Static files are served from the root directory

## Requirements Completed

✅ Backend application with JSON endpoints  
✅ Frontend calls backend and displays data  
✅ External public API integration (weather)

