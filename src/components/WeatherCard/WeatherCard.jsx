import React from 'react';
import { getWeatherIcon } from '../../utils/weatherIcons';
import styles from './WeatherCard.module.css';

function WeatherCard({ data }) {
  // Extrair dados relevantes
  const {
    name,
    sys: { country },
    main: { temp, humidity },
    weather: [{ description, main: weatherMain }]
  } = data;

  // Obter ícone baseado no clima
  const weatherIcon = getWeatherIcon(weatherMain);

  return (
    <div className={styles.weatherCard}>
      <div className={styles.location}>
        <h2 className={styles.cityName}>{name}</h2>
        <p className={styles.country}>{country}</p>
      </div>

      <div className={styles.weatherIcon}>
        {weatherIcon}
      </div>

      <div className={styles.temperature}>
        <span className={styles.temp}>{Math.round(temp)}</span>
        <span className={styles.unit}>°C</span>
      </div>

      <p className={styles.description}>
        {description.charAt(0).toUpperCase() + description.slice(1)}
      </p>

      <div className={styles.details}>
        <div className={styles.detailItem}>
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
          >
            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
          </svg>
          <div>
            <p className={styles.detailLabel}>Umidade</p>
            <p className={styles.detailValue}>{humidity}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;