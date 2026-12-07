import React, { useState } from 'react';
import './App.css';
import initialMovies from './data/movies';
import Header from './components/Header';
import Banner from './components/Banner';
import MovieList from './components/MovieList';
import MyTickets from './components/MyTickets';
import Footer from './components/Footer';

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [cart, setCart] = useState({});

  const handleBuyTicket = (movieId) => {
    const targetMovie = movies.find((m) => m.id === movieId);
    if (!targetMovie || targetMovie.availableTickets <= 0) return;

    setMovies((prev) =>
      prev.map((m) =>
        m.id === movieId
          ? {
              ...m,
              availableTickets: m.availableTickets - 1,
              soldTickets: m.soldTickets + 1
            }
          : m
      )
    );

    setCart((prev) => ({
      ...prev,
      [movieId]: (prev[movieId] || 0) + 1
    }));
  };

  const handleDecreaseTicket = (movieId) => {
    const currentQty = cart[movieId] || 0;
    if (currentQty <= 0) return;

    setMovies((prev) =>
      prev.map((m) =>
        m.id === movieId
          ? {
              ...m,
              availableTickets: m.availableTickets + 1,
              soldTickets: Math.max(0, m.soldTickets - 1)
            }
          : m
      )
    );

    setCart((prev) => {
      const nextQty = currentQty - 1;
      if (nextQty <= 0) {
        const { [movieId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [movieId]: nextQty };
    });
  };

  const tickets = Object.entries(cart).map(([id, quantity]) => {
    const movie = movies.find((m) => m.id === Number(id));
    return {
      id: movie.id,
      name: movie.name,
      price: movie.price,
      availableTickets: movie.availableTickets,
      quantity
    };
  });

  const totalTicketsCount = tickets.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header totalTickets={totalTicketsCount} />
      <main className="flex-grow-1">
        <Banner />
        <MovieList movies={movies} onBuyTicket={handleBuyTicket} />
        <MyTickets
          tickets={tickets}
          onIncrease={handleBuyTicket}
          onDecrease={handleDecreaseTicket}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
