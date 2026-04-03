import axios from "axios";
import { Fragment, useState } from "react";
import { formatMoney } from "../../utils/money";

export function CartItemDetails({ cartItem, loadCart }) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [newQuantity, setNewQuantity] = useState(cartItem.quantity);

  const toggleUpdating = () => {
    setIsUpdating(!isUpdating);
  };

  const updateCartItem = async () => {
    setIsUpdating(false);
    await axios.put(`/api/cart-items/${cartItem.productId}`, {
      quantity: Number(newQuantity),
    });
    await loadCart();
  };

  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
  };

  return (
    <div className="cart-item-details">
      <div className="product-name"
        data-testid="cart-item-name">
        {cartItem.product.name}
      </div>
      <div className="product-price"
        data-testid="cart-item-price">
        {formatMoney(cartItem.product.priceCents)}
      </div>
      <div className="product-quantity">
        <span data-testid="cart-item-quantity">
          Quantity: <span className="quantity-label">{cartItem.quantity}</span>
        </span>
        <span className="update-quantity-link link-primary">
          {isUpdating && (
            <>
              <input
                type="number"
                className="updateProductQuantity"
                value={newQuantity}
                onChange={(e) => setNewQuantity(e.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") { updateCartItem }
                }}
              />
              <button onClick={updateCartItem}>Save</button>
            </>
          )}
          <span className="update" onClick={toggleUpdating}>
            {!isUpdating && 'Update'}
          </span>
        </span>
        <span className="delete-quantity-link link-primary" 
          onClick={deleteCartItem}
          data-testid="cart-item-delete-quantity-link">
          Delete
        </span>
      </div>
    </div>
  );
}