import {
  Box,
  Card,
  CardContent,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material'
import AirRoundedIcon from '@mui/icons-material/AirRounded'
import AcUnitRoundedIcon from '@mui/icons-material/AcUnitRounded'
import CloudRoundedIcon from '@mui/icons-material/CloudRounded'
import NearMeRoundedIcon from '@mui/icons-material/NearMeRounded'
import NightsStayRoundedIcon from '@mui/icons-material/NightsStayRounded'
import ThunderstormRoundedIcon from '@mui/icons-material/ThunderstormRounded'
import WaterDropRoundedIcon from '@mui/icons-material/WaterDropRounded'
import WbSunnyRoundedIcon from '@mui/icons-material/WbSunnyRounded'
import WbCloudyRoundedIcon from '@mui/icons-material/WbCloudyRounded'
import { formatTemperature, getTemperatureTier } from '../utils/weatherFormatting.js'

function formatObservedTime(observedAt, timezoneOffset) {
  const cityTime = new Date((observedAt + timezoneOffset) * 1000)
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
  }).format(cityTime)
}

function getWeatherIcon(weather) {
  const { condition, iconCode } = weather
  const iconProps = { className: 'weather-icon', titleAccess: weather.description }

  if (condition.includes('thunder')) return <ThunderstormRoundedIcon {...iconProps} />
  if (condition.includes('snow')) return <AcUnitRoundedIcon {...iconProps} />
  if (condition.includes('rain') || condition.includes('drizzle')) return <WaterDropRoundedIcon {...iconProps} />
  if (condition.includes('cloud')) {
    return condition === 'clouds' && iconCode.startsWith('02')
      ? <WbCloudyRoundedIcon {...iconProps} />
      : <CloudRoundedIcon {...iconProps} />
  }
  if (['mist', 'fog', 'haze', 'smoke', 'dust'].some((part) => condition.includes(part))) {
    return <AirRoundedIcon {...iconProps} />
  }
  if (condition.includes('clear')) {
    return iconCode.endsWith('n')
      ? <NightsStayRoundedIcon {...iconProps} />
      : <WbSunnyRoundedIcon {...iconProps} />
  }
  return <CloudRoundedIcon {...iconProps} />
}

export default function InfoBox({ weather, unit, onUnitChange }) {
  const tier = getTemperatureTier(weather.tempC)
  const location = [weather.cityName, weather.countryCode].filter(Boolean).join(', ')

  return (
    <Card className={`weather-card temperature-tier-${tier.className}`} elevation={0}>
      <CardContent>
        <Box className="weather-heading">
          <Box>
            <Box className="location-line">
              <NearMeRoundedIcon />
              <Typography className="location">{location}</Typography>
            </Box>
            <Typography className="updated">
              Last updated {formatObservedTime(weather.observedAt, weather.timezoneOffset)}
            </Typography>
          </Box>
          {getWeatherIcon(weather)}
        </Box>

        <Box className="temperature-row">
          <Typography className={`temperature temperature-tone-${tier.className}`}>
            {formatTemperature(weather.tempC, unit)}
          </Typography>
          <Box>
            <Typography className="condition">{weather.description}</Typography>
            <Typography className="feels-like">
              Feels like {formatTemperature(weather.feelsLikeC, unit)}
            </Typography>
            <Typography className={`temperature-tier-label tier-label-${tier.className}`}>
              {tier.name} conditions
            </Typography>
          </Box>
        </Box>

        <Box className="weather-card-tools">
          <Typography className="unit-label">Temperature</Typography>
          <ToggleButtonGroup
            exclusive
            size="small"
            value={unit}
            onChange={(_, nextUnit) => nextUnit && onUnitChange(nextUnit)}
            aria-label="Temperature unit"
          >
            <ToggleButton value="celsius" aria-label="Celsius">°C</ToggleButton>
            <ToggleButton value="fahrenheit" aria-label="Fahrenheit">°F</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <Box className="details-grid">
          <Box className="detail"><WaterDropRoundedIcon /><span>Humidity</span><strong>{Math.round(weather.humidity)}%</strong></Box>
          <Box className="detail"><AirRoundedIcon /><span>Wind</span><strong>{Math.round(weather.windSpeedMs * 3.6)} km/h</strong></Box>
          <Box className="detail"><WbSunnyRoundedIcon /><span>High / low</span><strong>{formatTemperature(weather.tempMaxC, unit)} / {formatTemperature(weather.tempMinC, unit)}</strong></Box>
        </Box>
      </CardContent>
    </Card>
  )
}