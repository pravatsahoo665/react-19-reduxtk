import AddToCart from "./AddToCart";
import { Link } from "react-router-dom";

const Header=()=>{
    return(
        <header className="header">
        <div className="logo">🛍️ Pravat's Shop</div>
    
        <nav className="nav">
        <ul className="flex gap-6">
  <li>
    <Link to="/" className="text-white hover:text-yellow-400 font-semibold">Home</Link>
  </li>
  <li>
    <Link to="/products" className="text-white hover:text-yellow-400 font-semibold">Products</Link>
  </li>
</ul>


         
         
        </nav>
    <AddToCart />
      
      </header>
    )
}
export default Header;