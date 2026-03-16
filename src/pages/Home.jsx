import { useState, useEffect } from 'react'
import SearchForm from '../components/SearchForm'
import SearchResults from '../components/SearchResults'

export default function Home() {
const [movies, setMovies] = useState([])
const  [search, setSearch] = useState([])
const API_KEY = '92c83a2f'

    // Oppdaterer visning når søk endres
useEffect(() => {
    // Aktivere søk etter tre tegn, james bond som standard hvis ingen søk er gjort.
    const query = search.length >= 3 ? search : 'james bond'

    fetch(`https://www.omdbapi.com/?s=${query}&type=movie&apikey=92c83a2f`)
    .then(res => res.json())
    .then(data => {
        //Sjekk mot API om søket og oppdatering av opplisting.
        if (data.Search) {
            setMovies(data.Search)
        }
    })

    .catch(err => console.error("Failure loading:", err))
}, [search]) //kjøre useEffect på nytt ved endring i søk.

return (
    <section>
    <SearchForm setSearch={setSearch} />
    <SearchResults movies={movies} />
     </section>

)
}