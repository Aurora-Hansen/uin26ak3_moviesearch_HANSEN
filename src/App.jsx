import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MoviePage from './pages/MoviePage';


import './App.css'

export default function App()  {
  return (
      //bytte mellom sider uten å laste på nytt.
     <Router>
      <header>
        <nav>
           <h1>Filmkatalog</h1>
         </nav>
      </header>  
        {/*Definere hjemside og informasjonssiden. */}
      <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/:slug" element={<MoviePage />} />
          </Routes>
      </main>
    </Router> 
  )
}


