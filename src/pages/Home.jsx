import Hero from "../components/Hero";
import Productcard from "../components/Productcard";
import products from "../data/products";
function Home({ addToCart, addToWishlist }) {
  return (
    <div>
      <h1>🏠 Home Page</h1>
      <p>Welcome to Fashion Corner!</p>
      <Hero />

<h2>Featured Products</h2>

<div className="products-container">
  {products.slice(0, 3).map((item) => (
    <Productcard
      key={item.id}
      id={item.id}
      name={item.name}
      price={item.price}
      image={item.image}
       addToCart={() => addToCart(item)}
  addToWishlist={() => addToWishlist(item)}
    />
  ))}
</div>
    </div>
  );
}

export default Home;