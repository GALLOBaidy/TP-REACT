import { useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";

export const WishlistContext = createContext();

function WishlistProvider({ children }) {
  const [wishList, setWishList] = useState(() => {
    try {
      const saved = localStorage.getItem("wishlist");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Erreur JSON localStorage :", e);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishList));
  }, [wishList]);

  const addToList = (movie) => {
    if (!wishList.find((m) => m.id === movie.id)) {
      setWishList([...wishList, movie]);
    }
  };

  const removeList = (id) => {
    setWishList(wishList.filter((m) => m.id !== id));
  };

  return (
    <WishlistContext.Provider value={{ wishList, addToList, removeList }}>
      {children}
    </WishlistContext.Provider>
  );
}

export default WishlistProvider;
