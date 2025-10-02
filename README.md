# Buscador de GIFs con React

Aplicación sencilla para buscar y mostrar GIFs usando la API de Giphy, construida con React y Vite.

## 🚀 Instalación
1. Crear el proyecto (si aún no lo hiciste):
```bash
npm create vite@latest buscador-gifs -- --template react
cd buscador-gifs
npm install
```

## 🔑 Configurar API Key de Giphy
1. Crea una cuenta en `https://developers.giphy.com` y genera una API Key gratuita.
2. En la raíz del proyecto, crea un archivo `.env` con:
```env
VITE_GIPHY_API_KEY=TU_API_KEY_AQUI
```

## ▶️ Ejecutar en desarrollo
```bash
npm run dev
```
Luego abre `http://localhost:5173` en tu navegador.

## 📚 Conceptos trabajados
- **useState**: manejar el estado de búsqueda y resultados.
- **useEffect**: ejecutar la llamada a la API al cambiar el término de búsqueda.
- **Fetch API**: realizar la petición a Giphy.
- **Props**: pasar la lista de GIFs a `GifList` y de ahí a `GifCard`.

---

Si algo no funciona, verifica que la variable `VITE_GIPHY_API_KEY` esté definida y que reiniciaste el servidor tras crear o modificar el `.env`.