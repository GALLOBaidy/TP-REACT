import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { Link } from "react-router-dom";
import styles from "./navbar.module.css";

function Navbar() {
  const { wishList } = useContext(WishlistContext);

  return (
    <nav className={styles.nav}>
      <Link className={styles.link} to="/">Accueil</Link>
      <Link className={styles.link} to="/wishlist">Wishlist ({wishList.length})</Link>
    </nav>
  );
}

export default Navbar;
