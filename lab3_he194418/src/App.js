import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Students from "./pages/Students";
import StudentDetail from "./pages/StudentDetail";
import useFavorites from "./hooks/useFavorites";
import "./App.css";

function App() {
  const { favourites, toggleFavourite } = useFavorites();

  return (
    <BrowserRouter>
      <div className="app">
        <Navbar favouriteCount={favourites.length} />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/students"
              element={
                <Students
                  key="all"
                  favourites={favourites}
                  onToggleFavourite={toggleFavourite}
                />
              }
            />
            <Route
              path="/students/:id"
              element={
                <StudentDetail
                  favourites={favourites}
                  onToggleFavourite={toggleFavourite}
                />
              }
            />
            <Route
              path="/favourite"
              element={
                <Students
                  key="fav"
                  onlyFavourites={true}
                  favourites={favourites}
                  onToggleFavourite={toggleFavourite}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
