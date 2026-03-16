import MovieCard from './MovieCard'

export default function SearchResults({ movies }) {
   //Sjekk om film finnes og vise feilmelding hvis ikke.
    return (
        <section className="results-grid">
            {movies.length > 0 ? (
                movies.map((movie) => (
                    <MovieCard key={movie.imdbID} movie={movie} />
                ))
                ) : (
                    <p>Ingen funn.</p>
                )}
            
        </section>
    )
}