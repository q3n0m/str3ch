# 🌤️ Weather App

A beautiful, modern weather application that provides real-time weather updates and 5-day forecasts.

![Weather App Preview](https://via.placeholder.com/800x400/667eea/ffffff?text=Weather+App)

## Features

- 🔍 **City Search** - Search for weather by city name
- 📍 **Geolocation** - Get weather for your current location
- 🌡️ **Current Weather** - Temperature, humidity, wind speed, feels like, and visibility
- 📅 **5-Day Forecast** - Daily weather predictions
- 🌓 **Dark Mode** - Automatic dark mode based on system preferences
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 💾 **Persistent Storage** - Remembers your last searched city

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A free API key from [OpenWeatherMap](https://openweathermap.org/api)

### Setup

1. **Clone or download the project**

2. **Get an API Key**
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Generate an API key (it may take a few hours to activate)

3. **Configure the API Key**
   
   Open `script.js` and replace `YOUR_API_KEY_HERE` with your actual API key:
   
   ```javascript
   const API_KEY = 'your_actual_api_key_here';
   ```

4. **Run the Application**
   
   Simply open `index.html` in your web browser. You can:
   - Double-click the file
   - Use a local development server (recommended)
   - Use VS Code's Live Server extension

### Using a Local Server (Recommended)

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (npx)
npx serve

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Demo Mode

The app includes a demo mode that displays sample weather data when no API key is configured. This allows you to preview the UI and functionality before setting up your API key.

## Project Structure

```
weather-app/
├── index.html      # Main HTML structure
├── style.css       # Styling with CSS variables and responsive design
├── script.js       # Application logic and API integration
└── README.md       # Documentation
```

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid, Flexbox, and CSS Variables
- **JavaScript (ES6+)** - Async/await, Fetch API, Geolocation API
- **OpenWeatherMap API** - Weather data provider
- **Google Fonts** - Inter font family

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## API Endpoints Used

- `/weather` - Current weather data
- `/forecast` - 5-day / 3-hour forecast data

## Customization

### Changing the Color Theme

Edit the CSS variables in `style.css`:

```css
:root {
    --primary-color: #6366f1;
    --background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    /* ... other variables */
}
```

### Adding Temperature Unit Toggle

The app uses Celsius by default. To switch to Fahrenheit, change `units=metric` to `units=imperial` in the API calls in `script.js`.

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons from OpenWeatherMap
- Font: [Inter](https://fonts.google.com/specimen/Inter) from Google Fonts
