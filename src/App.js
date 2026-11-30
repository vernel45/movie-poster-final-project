import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Landing from "./pages/Landing";
import Movie from "./pages/Movie";
import MovieDetails from "./pages/Moviedetails";

function App() {
  return (
    <Router>
      <Nav />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/movie" element={<Movie />} />
        <Route path="/movie/:id" element={<Moviedetails />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;