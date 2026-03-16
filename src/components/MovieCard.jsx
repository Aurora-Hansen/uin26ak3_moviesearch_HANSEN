import { Link } from 'react-router-dom';

export default function MovieCard({ movie }) {
        //Definere feilmeldingsbildet.
    const missingimage = "/imgerr.png"

    //Endre tittel til småbokstaver og bytte mellomrom til bindestrek for Url
    const slug = movie.Title.toLowerCase().replace(/ /g, '-')

    return (
        <article className="movie-card">
            <img
                src={movie.Poster !== "N/A" ? movie.Poster : missingimage}
                alt={movie.Title} 

                onError={(e) => { e.target.src = missingimage}}
             />
            <h3>{movie.Title}</h3>
            <p> År: {movie.Year}</p>
            <Link to={`/${slug}`}>Se detaljer</Link>
        </article>
    )

}