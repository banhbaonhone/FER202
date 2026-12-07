import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { FaFilm, FaTicketAlt } from 'react-icons/fa';

function MovieCard({ movie, onBuyTicket }) {
  const isSoldOut = movie.availableTickets <= 0;

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={movie.image}
        alt={movie.name}
        className="movie-card-img"
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="d-flex align-items-center gap-2">
          <FaFilm className="text-primary" />
          <span>{movie.name}</span>
        </Card.Title>
        <Card.Text className="text-muted small mb-2">
          {movie.genre} &bull; {movie.duration} mins
        </Card.Text>
        <Card.Text className="mb-1">
          Available: <strong>{movie.availableTickets}</strong>
        </Card.Text>
        <Card.Text className="mb-3">
          Ticket Price: <strong>{movie.price.toLocaleString('vi-VN')} VND</strong>
        </Card.Text>
        <Button
          variant={isSoldOut ? 'secondary' : 'primary'}
          className="mt-auto d-flex align-items-center justify-content-center gap-2"
          disabled={isSoldOut}
          onClick={() => onBuyTicket(movie.id)}
        >
          <FaTicketAlt />
          <span>{isSoldOut ? 'Sold Out' : 'Buy Ticket'}</span>
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
