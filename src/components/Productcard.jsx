import "../styles/ProductCard.css";
import { Link } from "react-router-dom";
function ProductCard(props){

    return(

        <div className="card">

            <img src={props.image} />

            <h2>{props.name}</h2>

            <h3>₹ {props.price}</h3>

            <button onClick={props.addToCart}>Add To Cart</button>
                <button onClick={props.addToWishlist}>❤️ Wishlist</button>
               

<Link to={`/product/${props.id}`}>
    <h2>{props.name}</h2>
</Link>

        </div>

    )

}

export default ProductCard;