export default function SearchForm({ setSearch }) {

        // kjører når det fylles tegn i søkefeltet.
    const handleInputChange = (e) => {
        const value = e.target.value
        //Oppdatere hjemsiden med søk.
        setSearch(value)
    }


    return (
        <header>
            <label htmlFor="movie-search">Søk etter tittel:</label>
            <input
            id="movie-search"
            type="text"
            placeholder="Skriv minst 3 tegn for å søke"
            //Kjører ved hvert nye tegn i søkefeltet
            onChange={handleInputChange}
            />
        
       </header>
    )

}