import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const totalItems = useSelector((state) => state.cart.totalItems);
  const location = useLocation();
  
  // Don't show header on landing page
  if (location.pathname === '/') {
    return null;
  }

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h2>🌿 Paradise Nursery</h2>
        </Link>
        
        <nav className="nav">
          <Link 
            to="/products" 
            className={location.pathname === '/products' ? 'nav-link active' : 'nav-link'}
          >
            Plants
          </Link>
          <Link 
            to="/cart" 
            className={location.pathname === '/cart' ? 'nav-link cart-link active' : 'nav-link cart-link'}
          >
            <span className="cart-icon">🛒</span>
            <span className="cart-text">Cart</span>
            {totalItems > 0 && (
              <span className="cart-count">{totalItems}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
