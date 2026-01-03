# 🌤️ Weather App

Aplicativo web de consulta de clima desenvolvido em React, utilizando a OpenWeather API.

## 📋 Funcionalidades

- ✅ Busca de clima por nome da cidade
- ✅ Exibição de temperatura atual (°C)
- ✅ Descrição do clima
- ✅ Umidade do ar
- ✅ Ícones animados baseados no clima
- ✅ Tratamento de erros (cidade não encontrada, campo vazio)
- ✅ Indicador de carregamento
- ✅ Design glassmorphism moderno e responsivo

## 🚀 Tecnologias

- React 18
- CSS Modules
- OpenWeather API
- Hooks (useState)

## 📦 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/weather-app.git
cd weather-app
```

2. Instale as dependências:
```bash
npm install
```

3. Configure a API Key:
   - Crie uma conta em [OpenWeather](https://openweathermap.org/api)
   - Copie sua API Key
   - Renomeie `.env.example` para `.env`
   - Cole sua API Key no arquivo `.env`:
```
   REACT_APP_WEATHER_API_KEY=sua_chave_aqui
```

4. Inicie o projeto:
```bash
npm start
```

## 🎨 Design

O projeto utiliza o conceito de **Glassmorphism** (efeito vidro fosco) com:
- Cores clássicas e suaves
- Efeito blur e transparência
- Animações sutis
- Interface responsiva

## 📁 Estrutura do Projeto
```
weather-app/
├── src/
│   ├── components/
│   │   ├── SearchBar/
│   │   ├── WeatherCard/
│   │   ├── Loading/
│   │   └── ErrorMessage/
│   ├── services/
│   │   └── weatherService.js
│   ├── utils/
│   │   └── weatherIcons.js
│   └── App.jsx
└── ...
```

## 📝 Licença

MIT

## 👨‍💻 Autor

Ronald Lucas - https://github.com/lu241112003