import { useSelector } from "react-redux";
import { Link } from "react-router";

const AddToCart=()=>{
    const cardSelector = useSelector((state)=>state.cart.items);
    return(
       
    
        <div className="cart">
<Link to="/cart">
<img src="https://cdn-icons-png.flaticon.com/512/2331/2331970.png" alt="Cart Image" />
      <i className="fa-solid fa-cart-shopping"></i>
      <span className="cart-count">{cardSelector.length?cardSelector.length:0}</span>
</Link>
    </div>
    )
}
export default AddToCart;