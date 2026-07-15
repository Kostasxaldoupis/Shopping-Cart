import { Col, Row } from "react-bootstrap";
import { Storeitem } from "../components/Storeitem";
import storeItems from "../data/items.json";

export function Store() {
  return (
    <>
      <div className="mb-5 text-center">
        <h1 className="display-4 fw-bold">Football Store</h1>
        <p className="text-muted fs-5">
          Browse our collection of footballs for training, matches, and casual
          play. Add items to your cart and experience a realistic shopping
          checkout built for educational purposes.
        </p>
      </div>

      <Row md={2} xs={1} lg={3} className="g-4">
        {storeItems.map((item) => (
          <Col key={item.id}>
            <Storeitem {...item} />
          </Col>
        ))}
      </Row>
    </>
  );
}