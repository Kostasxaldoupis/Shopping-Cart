import { Badge, Button, Card } from "react-bootstrap";
import { formatCurrency } from "../utilities/formatCurrency";
import { useShoppingCart } from "../context/ShoppingCartContext";

type StoreItemProps = {
  id: number;
  name: string;
  price: number;
  imgUrl: string;
};

export function Storeitem({ id, name, price, imgUrl }: StoreItemProps) {
  const {
    getItemQuantity,
    IncreaseCartQauntity,
    DecreaseCartQauntity,
    removeFromCart,
  } = useShoppingCart();

  const quantity = getItemQuantity(id);

  return (
    <Card className="h-100 border-0 shadow-sm">
      <Card.Img
        variant="top"
        src={imgUrl}
        height="250"
        style={{
          objectFit: "cover",
          borderTopLeftRadius: "12px",
          borderTopRightRadius: "12px",
        }}
      />

      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="fw-bold fs-4 mb-0">
            {name}
          </Card.Title>

          <Badge bg="success" pill>
            In Stock
          </Badge>
        </div>

        <h4 className="text-primary fw-bold mb-4">
          {formatCurrency(price)}
        </h4>

        <div className="mt-auto">
          {quantity === 0 ? (
            <Button
              variant="primary"
              className="w-100"
              onClick={() => IncreaseCartQauntity(id)}
            >
              Add to Cart
            </Button>
          ) : (
            <>
              <div className="d-flex justify-content-center align-items-center gap-3 mb-3">
                <Button
                  variant="outline-secondary"
                  onClick={() => DecreaseCartQauntity(id)}
                >
                  −
                </Button>

                <div className="text-center">
                  <div className="fs-4 fw-bold">{quantity}</div>
                  <small className="text-muted">in cart</small>
                </div>

                <Button
                  variant="outline-secondary"
                  onClick={() => IncreaseCartQauntity(id)}
                >
                  +
                </Button>
              </div>

              <Button
                variant="outline-danger"
                className="w-100"
                onClick={() => removeFromCart(id)}
              >
                Remove from Cart
              </Button>
            </>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}