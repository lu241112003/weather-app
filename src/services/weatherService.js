// URL base e chave da API (vindas das variáveis de ambiente)
const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
const API_URL = process.env.REACT_APP_WEATHER_API_URL;

/**
 * Função para buscar dados do clima por nome da cidade
 * @param {string} city - Nome da cidade a ser pesquisada
 * @returns {Promise<Object>} - Dados do clima
 */
export const getWeatherByCity = async (city) => {
  try {
    // Montar URL da requisição
    const url = `${API_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=pt_br`;
    
    // Fazer requisição para a API
    const response = await fetch(url);
    
    // Verificar se a resposta foi bem-sucedida
    if (!response.ok) {
      // Tratar diferentes tipos de erro
      if (response.status === 404) {
        throw new Error('Cidade não encontrada. Verifique o nome e tente novamente.');
      } else if (response.status === 401) {
        throw new Error('Erro de autenticação. Verifique sua chave da API.');
      } else {
        throw new Error('Erro ao buscar dados do clima. Tente novamente mais tarde.');
      }
    }
    
    // Converter resposta para JSON
    const data = await response.json();
    
    return data;
  } catch (error) {
    // Se for um erro de rede
    if (error.message.includes('Failed to fetch')) {
      throw new Error('Erro de conexão. Verifique sua internet e tente novamente.');
    }
    
    // Propagar erro customizado
    throw error;
  }
};