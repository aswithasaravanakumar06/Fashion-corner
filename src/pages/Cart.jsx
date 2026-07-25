import "../styles/Cart.css";
function Cart({ cartItems, removeFromCart }) {
  return (
    <div className="cart-page">
      <h1>🛒 Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty</h2>
      ) : (
        cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <button  className="remove-btn" onClick={() => removeFromCart(item.id)}>
  Remove
</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;