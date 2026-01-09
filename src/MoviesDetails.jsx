import { useEffect } from "react";
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { WishlistContext } from "./context/WishlistContext";
import { useContext } from "react";
import styles from "./movieDetails.module.css";

function MovieDetails() {
  //on récupère l'id
  const { id } = useParams();

  const [details, setDetails] = useState(null);
  const [cast, setCast] = useState([]);
  const [loadingCast, setLoadingCast] = useState(true);
  const { addToList, wishList, removeList } = useContext(WishlistContext);
  const [similarMovies, setSimilarMovies] = useState([]);
  const navigate = useNavigate();
  const [baYtb, setBaYtb] = useState(null);

  //Function pour charger les détails
  const fetchDetails = () => {
    fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=4f63df2baad8e5b4bda9198d70a1a754&language=fr-FR`
    )
      .then((response) => response.json())
      .then((data) => {
        setDetails(data);
      })
      .catch((err) => console.error("Erreur API :", err));
  };

  //Pour charger les acteurs
  const fetchCast = () => {
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/credits?api_key=4f63df2baad8e5b4bda9198d70a1a754&language=fr-FR`
    )
      .then((response) => response.json())
      .then((data) => {
        console.log("CREDITS API =", data);
        setCast(data.cast || []);
        setLoadingCast(false);
      })
      .catch((err) => console.error("Erreur Api :", err));
  };

  //Pour les films similaires
  const fetchMoreMovies = () => {
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/similar?api_key=4f63df2baad8e5b4bda9198d70a1a754&language=fr-FR`
    )
      .then((response) => response.json())
      .then((data) => {
        setSimilarMovies(data.results || []);
      })
      .catch((err) => console.error("Erreur API :", err));
  };

  //Pour la Bande d'Annonce
  const fetchVideo = () => {
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos?api_key=4f63df2baad8e5b4bda9198d70a1a754&language=fr-FR`
    )
      .then((response) => response.json())
      .then((data) => {
        // Chercher la bande-annonce officielle YouTube
        const trailer = data.results.find(
          (video) => video.type === "Trailer" && video.site === "YouTube"
        );
        if (trailer) {
          setBaYtb(trailer.key);
          // on stocke juste la clé YouTube
        }
      })
      .catch((err) => console.error("Erreur API :", err));
  };
  //Tous les fetchs
  useEffect(() => {
    fetchDetails();
    fetchCast();
    fetchMoreMovies();
    fetchVideo();
  }, [id]);

  //Pour éviter les erreur
  if (!details) return <p>Chargement...</p>;

  const inWishlist = wishList.some((m) => m.id === details.id);

  return (
    <div>
      <h1> {details.title}</h1>
      <p className={styles.tagline}>{details.tagline}</p>
      <div className={styles.block}>
        <img
          src={`https://image.tmdb.org/t/p/w200${details.poster_path}`}
          alt={details.original_title}
        />
        <button
          className={styles.btn}
          onClick={() =>
            inWishlist ? removeList(details.id) : addToList(details)
          }
          style={{ marginTop: "20px" }}
        >
          {inWishlist ? "Retirer de la wishlist" : "Ajouter à la wishlist"}
        </button>
      </div>
      <p>
        {" "}
        <strong>Genres</strong> : {details.genres.map((g) => g.name).join(", ")}{" "}
      </p>
      <p>
        <strong>Note : </strong>
        {details.vote_average} ⭐
      </p>
      <p>
        <strong>Date de sortie : </strong>
        {details.release_date}
      </p>
      <p>{details.overview}</p>
      <p>
        <strong>Acteurs principaux : </strong>
      </p>
      {loadingCast ? (
        <p>Chargement des acteurs...</p>
      ) : cast.length > 0 ? (
        <p>
          {cast
            .slice(0, 5)
            .map((c) => c.name)
            .join(", ")}
        </p>
      ) : (
        <p>Aucun acteur trouvé</p>
      )}{" "}
      {baYtb && (
        <div className={styles.bande}>
          {" "}
          <h2>Bande‑annonce</h2>{" "}
          <div className={styles.content}>
          <iframe
            
            src={`https://www.youtube.com/embed/${baYtb}`}
            title="YouTube trailer"
            // allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            // allowFullScreen
            ></iframe>{" "}
            </div>
        </div>
      )}
      {similarMovies.length > 0 && (
        <div className="similar-section">
          <h2> Voir plus de films </h2>

          <div className={styles.cards}>
            {similarMovies.map((movie) => (
              <div className={styles.card} key={movie.id}>
                <img
                  src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                  alt={movie.title}
                />
                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{movie.title}</h3>
                  <button
                    className={styles.btn}
                    onClick={() => navigate(`/movie/${movie.id}`)}
                  >
                    Voir les détails
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieDetails;
