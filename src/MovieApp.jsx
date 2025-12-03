import { useState } from 'react'
import './MovieApp.css'

export const MovieApp = () => {

    const [search, setSearch] = useState('')
    const [movieList, setMovieList] = useState(null)

    const urlBase = 'https://imdb.iamidiotareyoutoo.com/search'


    const handleInputChange = ({ target }) => {
        setSearch(target.value)
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        fetchMovies()
    }

    const fetchMovies = async () => {
        try {
            const response = await fetch(`${urlBase}?q=${search}`)
            const data = await response.json()
            console.log(data);

            setMovieList(data)

        } catch (error) {
            console.error('Ha ocurrido el siguiente error: ', error)
        }
    }

    return (
        <div className='container'>
            <h1>Buscador de Películas</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder='Escribí una película'
                    value={search}
                    onChange={handleInputChange}
                />
                <button>Buscar</button>
            </form>
            {movieList &&
                <div className='movie-list'>
                    {movieList.description.map((movie, index) => (
                        <div key={index} className="movie-card">
                            <img
                                src={movie["#IMG_POSTER"]}
                                alt={movie["#TITLE"]}
                                className="w-full h-auto rounded shadow-lg"
                            />
                            <h2 className="mt-2 text-sm font-semibold">{movie["#TITLE"]} ({movie["#YEAR"]})</h2>
                            <p><h4>Protagonistas:</h4> {movie['#ACTORS']}</p>
                        </div>
                    ))}
                </div>
            }
        </div>
    )
}