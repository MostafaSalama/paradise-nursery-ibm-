import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="landing-overlay">
        <div className="landing-content">
          <h1 className="company-name">🌿 Paradise Nursery</h1>
          <div className="company-description">
            <p>
              Welcome to Paradise Nursery, where nature meets nurture! We are your premier destination for 
              beautiful, healthy houseplants that transform any space into a green sanctuary. From aromatic 
              herbs that delight your senses to medicinal plants that purify your air, and stunning decorative 
              plants that make a statement - we have everything you need to create your own indoor paradise.
            </p>
            <p>
              Our carefully curated collection features only the finest quality plants, each selected for their 
              beauty, health benefits, and ease of care. Whether you're a seasoned plant parent or just beginning 
              your green journey, Paradise Nursery is here to help you grow your perfect plant collection.
            </p>
          </div>
          
          <Link to="/products" className="get-started-btn">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
