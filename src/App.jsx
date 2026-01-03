import React, { useState } from 'react';
import SearchBar from './components/SearchBar/SearchBar';
import WeatherCard from './components/WeatherCard/WeatherCard';
import Loading from './components/Loading/Loading';
import ErrorMessage from './components/ErrorMessage/ErrorMessage';
import EmptyState from './components/EmptyState/EmptyState';
import { getWeatherByCity } from './services/weatherService';
import styles from './App.module.css';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Função para buscar dados do clima
  const handleSearch = async (city) => {
    // Validação: campo vazio
    if (!city.trim()) {
      setError('Por favor, digite o nome de uma cidade');
      setWeatherData(null);
      setHasSearched(true);
      return;
    }

    setLoading(true);
    setError(null);
    setWeatherData(null);
    setHasSearched(true);

    try {
      const data = await getWeatherByCity(city);
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.app}>
      <div className={styles.container}>
        <h1 className={styles.title}>Weather App</h1>
        <p className={styles.subtitle}>Consulte o clima de qualquer cidade do mundo</p>
        
        <SearchBar onSearch={handleSearch} />
        
        {/* Mostrar estado vazio inicial */}
        {!hasSearched && !loading && <EmptyState />}
        
        {/* Mostrar loading */}
        {loading && <Loading />}
        
        {/* Mostrar erro */}
        {error && hasSearched && !loading && <ErrorMessage message={error} />}
        
        {/* Mostrar dados do clima */}
        {weatherData && !loading && !error && <WeatherCard data={weatherData} />}
      </div>
    </div>
  );
}

export default App;