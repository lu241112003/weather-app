/**
 * Função para retornar o emoji/ícone apropriado baseado no tipo de clima
 * @param {string} weatherMain - Tipo principal do clima retornado pela API
 * @returns {string} - Emoji representando o clima
 */
export const getWeatherIcon = (weatherMain) => {
  // Mapear condições climáticas para emojis
  const iconMap = {
    'Clear': '☀️',
    'Clouds': '☁️',
    'Rain': '🌧️',
    'Drizzle': '🌦️',
    'Thunderstorm': '⛈️',
    'Snow': '❄️',
    'Mist': '🌫️',
    'Smoke': '💨',
    'Haze': '🌫️',
    'Dust': '💨',
    'Fog': '🌫️',
    'Sand': '💨',
    'Ash': '🌋',
    'Squall': '💨',
    'Tornado': '🌪️'
  };

  // Retornar o ícone correspondente ou um ícone padrão
  return iconMap[weatherMain] || '🌡️';
};