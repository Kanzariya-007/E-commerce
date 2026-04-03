import { Link } from 'react-router';
import './header.css';

type HeaderProps = {
  cart: {
    productId: string;
    quantity: number;
    deliveryOptionId: string;
  }[];
}

export function Header({ cart }: HeaderProps) {
  let totalQuantity = 0;
  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  });
  return (
    <div className="header">
      <div className="left-section">
        <Link to="/" className="header-link">
          <svg
            className="logo"
            data-testid="header-logo"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ width: '40px', height: '40px' }}
          >
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </Link>
      </div>

      <div className="middle-section">

        <input className="search-bar" type="text" placeholder="Search"
          data-testid="header-search-bar" />

        <button className="search-button"
          data-testid="header-search-button">
          <img className="search-icon" src="images/icons/search-icon.png" />
        </button>
      </div>

      <div className="right-section">

        <Link className="orders-link header-link" to="/orders"
          data-testid="header-orders-link">

          <span className="orders-text">Orders</span>
        </Link>


        <Link className="cart-link header-link" to="/checkout"
          data-testid="header-cart-link">
          <img className="cart-icon" src="images/icons/cart-icon.png" />
          <div className="cart-quantity">{totalQuantity}</div>
          <div className="cart-text">Cart</div>
        </Link>
      </div>
    </div>
  );
}