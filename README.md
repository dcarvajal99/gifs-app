# React + TypeScript + Vite

# GIFs App

Esta aplicación permite buscar y visualizar GIFs usando la API de Giphy. Está desarrollada con React + TypeScript y utiliza Vite como entorno de desarrollo.

## Características

- Búsqueda de GIFs por palabra clave
- Visualización de resultados en una cuadrícula
- Historial de búsquedas previas
- Componentes reutilizables y tipados

## Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/dcarvajal99/gifs-app.git
cd gifs-app
```

2. Instala las dependencias:

```bash
npm install
```

3. Configura tu API Key de Giphy:

Crea un archivo `.env` en la raíz y agrega:

```
VITE_GIPHY_API_KEY=tu_api_key_aqui
```

## Uso

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

## Estructura del proyecto

```
src/
  gifs/
    actions/
    components/
    interfaces/
    mock-data/
    shared/
  GifsApp.tsx
  main.tsx
  index.css
```

## Scripts útiles

- `npm run dev`: Inicia el servidor de desarrollo
- `npm run build`: Compila la app para producción
- `npm run preview`: Previsualiza la app compilada

## Tecnologías

- React
- TypeScript
- Vite
- Axios

## Licencia

MIT
