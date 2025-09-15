import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { incrementQuantity, decrementQuantity, removeFromCart } from '../store/cartSlice';
import './ShoppingCart.css';

const ShoppingCart = () => {
  const dispatch = useDispatch();
  const { items, totalItems, totalAmount } = useSelector((state) => state.cart);

  const handleIncrement = (plantId) => {
    dispatch(incrementQuantity(plantId));
  };

  const handleDecrement = (plantId) => {
    dispatch(decrementQuantity(plantId));
  };

  const handleRemove = (plantId) => {
    dispatch(removeFromCart(plantId));
  };

  const handleCheckout = () => {
    alert('Coming Soon! Checkout functionality will be available soon.');
  };

  if (items.length === 0) {
    return (
      <div className="shopping-cart empty-cart">
        <div className="container">
          <div className="empty-cart-content">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any plants to your cart yet.</p>
            <Link to="/products" className="continue-shopping-btn">
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="shopping-cart">
      <div className="container">
        <div className="cart-header">
          <h1>🛒 Your Shopping Cart</h1>
          <div className="cart-summary">
            <span className="total-items">{totalItems} item{totalItems !== 1 ? 's' : ''}</span>
            <span className="total-cost">${totalAmount.toFixed(2)}</span>
          </div>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                
                <div className="item-details">
                  <h3 className="item-name">{item.name}</h3>
                  <p className="item-description">{item.description}</p>
                  <div className="item-price">
                    <span className="unit-price">${item.price.toFixed(2)} each</span>
                    <span className="total-price">${(item.price * item.quantity).toFixed(2)} total</span>
                  </div>
                </div>
                
                <div className="item-controls">
                  <div className="quantity-controls">
                    <button 
                      className="quantity-btn decrease"
                      onClick={() => handleDecrement(item.id)}
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                      className="quantity-btn increase"
                      onClick={() => handleIncrement(item.id)}
                    >
                      +
                    </button>
                  </div>
                  
                  <button 
                    className="remove-btn"
                    onClick={() => handleRemove(item.id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-footer">
            <div className="cart-totals">
              <div className="total-row">
                <span>Total Items:</span>
                <span>{totalItems}</span>
              </div>
              <div className="total-row grand-total">
                <span>Total Cost:</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <div className="cart-actions">
              <Link to="/products" className="continue-shopping-btn">
                Continue Shopping
              </Link>
              <button className="checkout-btn" onClick={handleCheckout}>
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
