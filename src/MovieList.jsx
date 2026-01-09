import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./movielist.module.css";

function MovieList() {
  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);
  const [category, setCategory] = useState("popular"); // catégorie par défaut => popular
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Fonction pour charger les films selon la catégorie
  const fetchMovies = () => {
    fetch(
      `https://api.themoviedb.org/3/movie/${category}?api_key=4f63df2baad8e5b4bda9198d70a1a754&language=fr-FR&page=${page}`
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data.results.length);
        setMovies(data.results);
        setTotalPages(data.total_pages);
      })
      .catch((err) => console.error("Erreur API :", err));
  };

  // Charger les films au changement de catégorie
  useEffect(() => {
    fetchMovies();
  }, [category, page]);

  // Filtrage par recherche
  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Liste des films</h1>

      {/* Boutons de catégories */}
      <div className={styles.category}>
        <button
          className={styles.btn}
          onClick={() => {setCategory("now_playing");
            setPage(1);
          }}
        >
          Lecture en cours
        </button>
        <button
          className={styles.btn}
          onClick={() => {
            setCategory("popular");
            setPage(1);
          }}
        >
          Populaire
        </button>
        <button
          className={styles.btn}
          onClick={() => {
            setCategory("top_rated");
            setPage(1);
          }}
        >
          Les mieux notés
        </button>
        <button
          className={styles.btn}
          onClick={() => {
            setCategory("upcoming");
            setPage(1);
          }}
        >
          Prochain
        </button>
      </div>

      {/* Recherche */}
      <input
        type="text"
        placeholder="Rechercher un film..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "20px", padding: "5px", width: "250px" }}
      />

      {/* Liste des films */}
      <ul className={styles.cards}>
        {filteredMovies.map((movie) => (
          <li key={movie.id} className={styles.card}>
            <img
              src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
              alt={movie.title}
            />
            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>{movie.title}</h3>
              <p> Note : {movie.vote_average}⭐</p>

              {/* Bouton détails */}
              <button
                className={styles.btn}
                onClick={() => navigate(`/movie/${movie.id}`)}
              >
                Voir les détails
              </button>
            </div>
          </li>
        ))}
      </ul>
      {/* Pagination  */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <button
          className={styles.btn}
          onClick={() => {setPage(page - 1);console.log("PAGE AVANT =", page);}}
          disabled={page === 1}
        >
          Précédent
        </button>

        <span>Page {page}</span>

        <button
          className={styles.btn}
          onClick={() => {setPage(page + 1);console.log("PAGE APRES =", page);}}
          disabled={page === totalPages}
        >
          Suivant
        </button>
      </div>
    </div>
  );
}

export default MovieList;
