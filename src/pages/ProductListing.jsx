import { plants, categories } from '../data/plants';
import PlantCard from '../components/PlantCard';
import './ProductListing.css';

const ProductListing = () => {
  // Group plants by category
  const plantsByCategory = plants.reduce((acc, plant) => {
    if (!acc[plant.category]) {
      acc[plant.category] = [];
    }
    acc[plant.category].push(plant);
    return acc;
  }, {});

  return (
    <div className="product-listing">
      <div className="container">
        <div className="page-header">
          <h1>🌿 Our Plant Collection</h1>
          <p>Transform your space with our carefully curated selection of beautiful houseplants</p>
        </div>

        {Object.entries(plantsByCategory).map(([categoryKey, categoryPlants]) => (
          <section key={categoryKey} className="category-section">
            <div className="category-header">
              <h2>{categories[categoryKey].name}</h2>
              <p>{categories[categoryKey].description}</p>
            </div>
            
            <div className="plants-grid">
              {categoryPlants.map((plant) => (
                <PlantCard key={plant.id} plant={plant} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default ProductListing;
