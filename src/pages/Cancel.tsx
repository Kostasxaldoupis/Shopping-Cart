import { Button, Card, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Cancel() {
  return (
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <Card className="text-center shadow p-4" style={{ maxWidth: "550px" }}>
        <div style={{ fontSize: "70px" }}>❌</div>

        <h1 className="mt-3">Payment Cancelled</h1>

        <p className="text-muted">
          Your payment was cancelled and no charge was made.
        </p>

        <div className="alert alert-warning mt-3">
          <strong>Sandbox Mode</strong>
          <br />
          This project uses Stripe Test Mode for demonstration purposes.
          No real money is processed.
        </div>

        <Link to="/store">
          <Button variant="danger" className="mt-3">
            Back to Store
          </Button>
        </Link>
      </Card>
    </Container>
  );
}