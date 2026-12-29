# Weatherly

Weatherly is a responsive weather dashboard built with React, Material UI, and the OpenWeatherMap Current Weather API.

**Live demo:** [weatherly on Vercel](https://weather-5md8rlq8b-vaishnavialladi05-1141.vercel.app)

## Features

- Search for a city with input validation and helpful error messages.
- View current conditions, local observation time, humidity, wind speed, and daily high/low.
- See condition-specific MUI weather icons and weather-themed backgrounds.
- Switch between Celsius and Fahrenheit.
- Handle loading, empty, API error, and invalid-location states.
- Keep API requests in a service layer with response validation and cancellation of obsolete searches.
- See a small MUI button-variant example below the forecast.

## Screenshots

![Weatherly desktop view](./screenshots/demo1.png)

![Weatherly forecast details](./screenshots/demo2.png)

## Run locally

Requirements: Node.js 20.19+ (or 22.12+) and npm.

1. Install dependencies:
   ```powershell
   npm install
   ```
2. Create `.env` from the example:
   ```powershell
   Copy-Item .env.example .env
   ```
3. Set `VITE_OPENWEATHER_API_KEY` in `.env` to an OpenWeather API key.
4. Start the development server:
   ```powershell
   npm run dev
   ```

The `VITE_` prefix means the key is included in client-side code and can be seen by visitors. Use a key intended for browser use, monitor its quota, and never commit `.env`.

## Checks

```powershell
npm test
npm run lint
npm run build
```

## Project structure

```text
src/
  components/
    ButtonTest.jsx   MUI button-variant example
    InfoBox.jsx      Weather card and temperature display
    SearchBox.jsx    Controlled city search and validation
    WeatherApp.jsx   Application state and component composition
  services/
    weatherApi.js    OpenWeather request and response normalization
  utils/
    weatherFormatting.js  Temperature conversion and tier helpers
```
