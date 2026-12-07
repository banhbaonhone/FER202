import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import MovieCard from './MovieCard';

function MovieList({ movies, onBuyTicket }) {
  return (
    <section id="now-showing" className="py-5">
      <Container id="movies">
        <h3 className="fw-bold mb-4">Now Showing</h3>
        <Row className="g-4">
          {movies.map((movie) => (
            <Col key={movie.id} xs={12} md={6} lg={4}>
              <MovieCard movie={movie} onBuyTicket={onBuyTicket} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default MovieList;
