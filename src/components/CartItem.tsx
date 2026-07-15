import { Button, Card, Stack } from "react-bootstrap";
import { useShoppingCart } from "../context/ShoppingCartContext";
import storeItems from "../data/items.json";
import { formatCurrency } from "../utilities/formatCurrency";

type CartItemProps = {
  id: number;
  quantity: number;
};

export function CartItem({ id, quantity }: CartItemProps) {
  const { removeFromCart } = useShoppingCart();

  const item = storeItems.find((i) => i.id === id);
  if (!item) return null;

  return (
    <Card className="border-0 shadow-sm mb-3">
      <Card.Body>
        <Stack direction="horizontal" gap={3}>
          <img
            src={item.imgUrl}
            alt={item.name}
            style={{
              width: "100px",
              height: "100px",
              objectFit: "cover",
              borderRadius: "12px",
            }}
          />

          <div className="flex-grow-1">
            <h5 className="mb-1">{item.name}</h5>

            <small className="text-muted">
              {formatCurrency(item.price)} each
            </small>

            <div className="mt-2">
              <span className="badge bg-primary">
                Quantity: {quantity}
              </span>
            </div>
          </div>

          <div className="text-end">
            <h5 className="fw-bold mb-3">
              {formatCurrency(item.price * quantity)}
            </h5>

            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </Button>
          </div>
        </Stack>
      </Card.Body>
    </Card>
  );
}