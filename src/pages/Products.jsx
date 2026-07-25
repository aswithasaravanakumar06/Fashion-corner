import Productcard from "../components/Productcard";
import SearchBar from "../components/SearchBar";
import products from "../data/products";
import { useState } from "react";

function Products({ addToCart, addToWishlist }) {
  const [search, setSearch] = useState("");

  return (
    <>
      <h1>All Products</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="products-container">
        {products
          .filter((item) =>
            item.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((item) => (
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
    </>
  );
}

export default Products;