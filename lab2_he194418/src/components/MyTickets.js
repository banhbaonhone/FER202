import React from 'react';
import { Container, Table, Button } from 'react-bootstrap';

function MyTickets({ tickets, onIncrease, onDecrease }) {
  const grandTotal = tickets.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section id="my-ticket" className="py-4">
      <Container>
        <h3 className="fw-bold mb-3">My ticket</h3>
        {tickets.length === 0 ? (
          <p className="text-muted">No tickets selected yet.</p>
        ) : (
          <Table striped bordered hover responsive className="bg-white">
            <thead>
              <tr>
                <th>Movie Name</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td>{ticket.name}</td>
                  <td>
                    <Button
                      size="sm"
                      variant="outline-secondary"
                      onClick={() => onDecrease(ticket.id)}
                    >
                      -
                    </Button>
                    <span className="mx-2">{ticket.quantity}</span>
                    <Button
                      size="sm"
                      variant="outline-secondary"
                      disabled={ticket.availableTickets <= 0}
                      onClick={() => onIncrease(ticket.id)}
                    >
                      +
                    </Button>
                  </td>
                  <td>{ticket.price.toLocaleString('vi-VN')} VND</td>
                  <td>{(ticket.price * ticket.quantity).toLocaleString('vi-VN')} VND</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3} className="text-end fw-bold">
                  Total
                </td>
                <td className="fw-bold">
                  {grandTotal.toLocaleString('vi-VN')} VND
                </td>
              </tr>
            </tfoot>
          </Table>
        )}
      </Container>
    </section>
  );
}

export default MyTickets;
