# Weather Forecast Web Application

A responsive web application that allows users to search for current weather conditions by city name, view the location on Google Maps, and access a 5-day weather forecast (requires login).

## Features

- **Search Weather by City Name**: Enter any city name to get current weather details including temperature, humidity, weather condition, and wind speed.
- **Google Maps Integration**: View the searched city on an interactive Google Map.
- **5-Day Weather Forecast**: Access a 5-day weather forecast (requires user login).
- **User Authentication**: Login functionality using the Reqres API.

## Technologies Used

- HTML5, CSS3, JavaScript (ES6+)
- OpenWeather API for weather data
- Google Maps JavaScript API for map integration
- Reqres API for user authentication

## API Keys Required

To run this application, you need to obtain and add the following API keys:

1. **OpenWeather API Key**:
   - Sign up at [OpenWeather](https://openweathermap.org/api)
   - Replace `YOUR_OPENWEATHER_API_KEY` in the script.js file

2. **Google Maps API Key**:
   - Get a key from [Google Cloud Console](https://console.cloud.google.com/)
   - Enable Maps JavaScript API and Geocoding API
   - Replace `YOUR_API_KEY` in the index.html file

## Setup Instructions

1. Clone this repository
2. Add your API keys as mentioned above
3. Open index.html in your browser

## Login Credentials (for testing)

Use the following credentials for testing the login functionality with Reqres API:

- Email: eve.holt@reqres.in
- Password: cityslicka

## Deployment

This application can be deployed on platforms like Netlify or Vercel for free hosting.

## Screenshots

(Add screenshots of your application here)

## Future Enhancements

- Add user registration functionality
- Implement weather alerts
- Add historical weather data
- Include more detailed weather information

## License

MIT