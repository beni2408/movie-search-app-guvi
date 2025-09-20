import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SearchPage from "./components/SearchPage";
import MovieDetails from "./components/MovieDetails";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <header className="bg-blue-600 text-white shadow-lg">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold text-center">
              🎬 Movie Search App
            </h1>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<SearchPage />} />
            <Route path="/movie/:imdbID" element={<MovieDetails />} />
          </Routes>
        </main>

        <footer className="bg-gray-800 text-white text-center py-4 mt-12">
          <p>&copy; 2024 Movie Search App. Built with React & OMDB API.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
