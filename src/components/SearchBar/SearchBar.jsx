import React, { useState } from 'react';
import styles from './SearchBar.module.css';

function SearchBar({ onSearch }) {
  const [city, setCity] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  // Sugestões de cidades populares
  const popularCities = [
    { name: 'São Paulo', country: 'BR', icon: '🇧🇷' },
    { name: 'Rio de Janeiro', country: 'BR', icon: '🇧🇷' },
    { name: 'Curitiba', country: 'BR', icon: '🇧🇷' },
    { name: 'Londres', country: 'GB', icon: '🇬🇧' },
    { name: 'Paris', country: 'FR', icon: '🇫🇷' },
    { name: 'Nova York', country: 'US', icon: '🇺🇸' },
    { name: 'Tóquio', country: 'JP', icon: '🇯🇵' },
    { name: 'Lisboa', country: 'PT', icon: '🇵🇹' }
  ];

  // Função para lidar com o submit do formulário
  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city);
      setIsFocused(false);
    }
  };

  // Função para lidar com mudanças no input
  const handleChange = (e) => {
    setCity(e.target.value);
  };

  // Função para selecionar cidade sugerida
  const handleCitySelect = (cityName) => {
    setCity(cityName);
    onSearch(cityName);
    setIsFocused(false);
  };

  // Função para detectar Enter
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <div className={styles.searchContainer}>
      <form className={styles.searchForm} onSubmit={handleSubmit}>
        <div className={styles.inputWrapper}>
          <div className={styles.searchIcon}>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </div>
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Digite o nome da cidade..."
            value={city}
            onChange={handleChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            onKeyDown={handleKeyDown}
          />
          {city && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={() => setCity('')}
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="18" 
                height="18" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          )}
        </div>
        <button type="submit" className={styles.searchButton}>
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </form>

      {/* Dicas de pesquisa */}
      <div className={styles.searchTips}>
        <div className={styles.tipIcon}>💡</div>
        <p className={styles.tipText}>
          Dica: Você pode pesquisar por cidade ou cidade + país (ex: "Paris, FR")
        </p>
      </div>

      {/* Sugestões de cidades populares */}
      {isFocused && !city && (
        <div className={styles.suggestions}>
          <p className={styles.suggestionsTitle}>Cidades populares</p>
          <div className={styles.citiesGrid}>
            {popularCities.map((cityItem, index) => (
              <button
                key={index}
                className={styles.cityButton}
                onClick={() => handleCitySelect(cityItem.name)}
                type="button"
              >
                <span className={styles.cityIcon}>{cityItem.icon}</span>
                <span className={styles.cityName}>{cityItem.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchBar;