const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve static files (index.html, etc.)
app.use(express.static(path.join(__dirname)));

// Endpoint 1: Returns JSON data about projects
app.get('/api/projects', (req, res) => {
  const projects = [
    {
      id: 1,
      name: 'TensorFlow.js Model Trainer',
      description: 'Interactive ML model training with real-time accuracy visualization',
      technologies: ['JavaScript', 'TensorFlow.js', 'Chart.js'],
      status: 'completed'
    },
    {
      id: 2,
      name: 'Weather Dashboard',
      description: 'Real-time weather information using external API',
      technologies: ['JavaScript', 'Weather API', 'Express'],
      status: 'completed'
    },
    {
      id: 3,
      name: 'Full-Stack JavaScript App',
      description: 'Complete application with backend and frontend integration',
      technologies: ['Node.js', 'Express', 'JavaScript'],
      status: 'completed'
    }
  ];
  
  res.json({
    success: true,
    count: projects.length,
    data: projects
  });
});

// Endpoint 2: Returns user stats
app.get('/api/stats', (req, res) => {
  res.json({
    success: true,
    data: {
      totalProjects: 3,
      technologiesUsed: 8,
      linesOfCode: 1250,
      lastUpdated: new Date().toISOString()
    }
  });
});

// Endpoint 3: Weather API (external API integration)
app.get('/api/weather', async (req, res) => {
  try {
    const city = req.query.city || 'London';
    
    // Using wttr.in - a free weather API that doesn't require API key
    const fetch = (await import('node-fetch')).default;
    const response = await fetch(`https://wttr.in/${city}?format=j1`);
    
    if (!response.ok) {
      throw new Error('Weather API request failed');
    }
    
    const weatherData = await response.json();
    const current = weatherData.current_condition[0];
    const location = weatherData.nearest_area[0];
    
    res.json({
      success: true,
      data: {
        location: `${location.areaName[0].value}, ${location.country[0].value}`,
        temperature: `${current.temp_C}°C (${current.temp_F}°F)`,
        feelsLike: `${current.FeelsLikeC}°C (${current.FeelsLikeF}°F)`,
        condition: current.weatherDesc[0].value,
        humidity: `${current.humidity}%`,
        windSpeed: `${current.windspeedKmph} km/h`,
        visibility: `${current.visibility} km`,
        pressure: `${current.pressure} mb`,
        uvIndex: current.uvIndex,
        localTime: weatherData.current_condition[0].localObsDateTime
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch weather data',
      message: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`API endpoints available:`);
  console.log(`  - http://localhost:${PORT}/api/projects`);
  console.log(`  - http://localhost:${PORT}/api/stats`);
  console.log(`  - http://localhost:${PORT}/api/weather?city=London`);
});
