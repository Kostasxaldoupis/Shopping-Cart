import { Button, Offcanvas, Stack } from "react-bootstrap";
import { useShoppingCart } from "../context/ShoppingCartContext";
import { CartItem } from "./CartItem";
import { formatCurrency } from "../utilities/formatCurrency";
import storeItems from "../data/items.json";

type ShoppingCartProps = {
  isOpen: boolean;
};

export function ShoppingCart({ isOpen }: ShoppingCartProps) {
  const { closeCart, cartItems } = useShoppingCart();

  const total = cartItems.reduce((total, cartItem) => {
    const item = storeItems.find((i) => i.id === cartItem.id);
    return total + (item?.price || 0) * cartItem.quantity;
  }, 0);

  async function handleCheckout() {
    try {
      const response = await fetch(
        "http://localhost:3000/api/create-checkout-session",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            items: cartItems,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create checkout session.");
      }

      const { url } = await response.json();

      window.location.href = url;
    } catch (error) {
      console.error(error);
      alert("Something went wrong while starting checkout.");
    }
  }

  return (
    <Offcanvas show={isOpen} onHide={closeCart} placement="end">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title className="fw-bold">
          🛒 Your Cart
        </Offcanvas.Title>
      </Offcanvas.Header>

      <Offcanvas.Body className="d-flex flex-column">
        {cartItems.length === 0 ? (
          <div className="text-center text-muted mt-5">
            <h4>Your cart is empty</h4>
            <p>Add a football to get started!</p>
          </div>
        ) : (
          <>
            <Stack gap={3} className="flex-grow-1">
              {cartItems.map((item) => (
                <CartItem key={item.id} {...item} />
              ))}
            </Stack>

            <hr />

            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="fs-5 fw-semibold">Total</span>
              <span className="fs-4 fw-bold text-success">
                {formatCurrency(total)}
              </span>
            </div>

            <Button
              variant="success"
              size="lg"
              className="w-100"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </Button>

            <small className="text-center text-muted mt-2">
              Educational project — checkout coming soon.
            </small>
          </>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
}