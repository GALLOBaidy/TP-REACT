import { useContext, useState } from "react";
import { WishlistContext } from "./context/WishlistContext";
import styles from "./wishlist.module.css";
function WishList() {
  const { wishList, removeList } = useContext(WishlistContext);
  const [search, setSearch] = useState("");

  const filtered = wishList.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className={styles.title}>Mes films</h1>
      <input
        type="text"
        className={styles.search}
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <p>Aucun film trouvé</p>
      ) : (
        <section className={styles.cards}>
          {filtered.map((movie) => (
            <div className={styles.card} key={movie.id}>
              <img
                src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                alt={movie.title}
              />
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{movie.title}</h3>
                <button
                  className={styles.btn}
                  onClick={() => removeList(movie.id)}
                >
                  {" "}
                  Supprimer de la liste
                </button>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default WishList;
