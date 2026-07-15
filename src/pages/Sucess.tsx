import { Button, Card, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Success() {
  return (
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <Card className="text-center shadow p-4" style={{ maxWidth: "550px" }}>
        <div style={{ fontSize: "70px" }}>✅</div>

        <h1 className="mt-3">Payment Successful!</h1>

        <p className="text-muted">
          Thank you for testing the checkout system.
        </p>

        <div className="alert alert-success mt-3">
          Your payment was completed successfully.
        </div>

        <div className="alert alert-warning">
          <strong>Sandbox Mode</strong>
          <br />
          This payment was made using Stripe Test Mode.
          No real money has been charged.
        </div>

        <Link to="/store">
          <Button variant="success" className="mt-3">
            Continue Shopping
          </Button>
        </Link>
      </Card>
    </Container>
  );
}