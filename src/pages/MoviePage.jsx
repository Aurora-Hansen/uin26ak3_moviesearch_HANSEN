import { useParams, Link } from 'react-router-dom'
import { useState, useEffect} from 'react'


export default function MoviePage() {
        // Hente slug + state for å lagre filmdata.
    const { slug } = useParams()
    const [movie, setMovie] = useState(null)
    const API_KEY = '92c83a2f'


    useEffect(() => {
        // Bytte ut bindrestrek med mellomrom.
        const title = slug.replace(/-/g, ' ')

        //Hente ut informasjon om valgt film.
        fetch(`https://www.omdbapi.com/?t=${title}&apikey=92c83a2f`)
        .then(res => res.json())
        .then(data => setMovie(data))
    }, [slug])

        //Reservebilde ved feil.
    const missingimage ="/imgerr.png"
        
        //Laste beskjed ved kall.
    if (!movie) return <p>Laster...</p>


    return (
        <article className="movie-details">
            <header>
                {/* Gå tilbake til hjemside fra infoside.*/} 
                <Link to="/"> Tilbake til forside</Link>
               <h2>{movie.Title}</h2>
            </header>
          <section>
            <img 
            //SJekk om filmen har et bildet, mangler det vises valgt errorbildet
                src={movie.Poster !== "N/A" ? movie.Poster : "/imgerr.png"} 
                alt={movie.Title} 
                //Få nettleseren til å vise errorbildet også hvis lenken er ødelagt.
                onError={(e) => {e.target.src = missingimage}}
            />
            {/*Valgt informasjon som vises om filmen. */}
            <p><strong>År:</strong> {movie.Year}</p>
            <p><strong>Sjanger:</strong> {movie.Genre}</p>
            <p><strong>Rating:</strong> {movie.imdbRating} / 10 </p>
            <p><strong>Handling:</strong> {movie.Plot}</p>
            </section>
        </article>

    )

}