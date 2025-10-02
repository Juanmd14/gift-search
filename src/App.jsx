import { useEffect, useState } from 'react';
import './App.css'
import GifList from './components/GifList/GifList';

function App() {


  /*01- Estado para la busqueda del usuario */
  const [query, setQuery] = useState("Sheldon");

  /*02 - Estado para los gifs */
  const [gifs, setGifs] = useState([]);


  /*03 - UseEffect para hacer el fetch a la API con mi APIKey + la palabra que ingrese el usuario */
  useEffect(() => {
        if(!query) return

        const fetchGifs = async () => {
          try {
            const apiKey = import.meta.env.VITE_GIPHY_API_KEY;
            const url = `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=${query}&limit=20`;
            const response = await fetch(url);
            const data = await response.json();                   
            setGifs(data.data)//guardamos el array de gifs en el estado            
          } catch (error) {
            console.error("Error al obtener los Gifs: ", error)
          }
        }   
        
        fetchGifs()

  }, [query]); //se dispara cada vez que cambia "query"



  /* 04 - Función que se encargue de manejar el submit */
  const handleSubmit = (e) => {
        e.preventDefault();
        const searchValue = e.target.elements.search.value.trim();
        if(searchValue){
          setQuery(searchValue);
          e.target.reset();//aca reseteamos el input para que quede vacio
        }
  };

  
  return (
   <div className='App'>
    <h1>Buscador de Gifs 🐱‍👤</h1>

    <form className='search-form' onSubmit={handleSubmit}>

      <input 
      type="text"
      name='search'
      placeholder='Buscar Gif...'
      className='search-input'
      />

      <button type='submit' className='search-btn'>
        Buscar 🔍
      </button>
    </form>

    {/* PASAR LOS GIFS COMO PROPS */}
    <GifList gifs={gifs}/>
   </div>
  )
}

export default App
