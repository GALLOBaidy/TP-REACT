import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import MovieList from "./MovieList";
import MovieDetails from "./MoviesDetails"
import WishList from "./WishList";
import Navbar from "./compenants/Navbar";

function App() {
  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<MovieList />} />
      <Route path="/movie/:id" element={<MovieDetails />} />
      <Route path="/wishlist" element={<WishList />} />
    </Routes>
    </>
  );
}

export default App;
