import React from 'react';
import { Carousel, Container } from 'react-bootstrap';

const slides = [
  {
    id: 1,
    image: '/banner1.jpg',
    title: 'Avengers: Endgame - Special Promotion',
    description: '20% off weekend tickets for all IMAX screenings.'
  },
  {
    id: 2,
    image: '/banner2.jpg',
    title: 'Dune: Part Two - Now in Dolby Atmos',
    description: 'Book your seats online and skip the queue at the counter.'
  },
  {
    id: 3,
    image: '/banner3.jpg',
    title: 'Family Weekend Combo',
    description: 'Free popcorn when booking 2 or more animation movie tickets.'
  }
];

function Banner() {
  return (
    <section id="home" className="py-4 bg-white border-bottom">
      <Container>
        <h2 className="text-center fw-bold mb-3">DISCOVER YOUR MOVIE</h2>
        <Carousel controls indicators interval={3500} pause="hover">
          {slides.map((slide) => (
            <Carousel.Item key={slide.id}>
              <img
                className="d-block w-100 carousel-img rounded"
                src={slide.image}
                alt={slide.title}
              />
              <Carousel.Caption className="carousel-caption-bg">
                <h3>{slide.title}</h3>
                <p>{slide.description}</p>
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </section>
  );
}

export default Banner;
