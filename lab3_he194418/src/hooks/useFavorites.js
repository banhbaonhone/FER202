import { useState, useEffect } from "react";

function useFavorites() {
  const [favourites, setFavourites] = useState(() => {
    try {
      const saved = localStorage.getItem("favouriteStudents");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("favouriteStudents", JSON.stringify(favourites));
  }, [favourites]);

  const toggleFavourite = (id) => {
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return { favourites, toggleFavourite };
}

export default useFavorites;
