import React,{useContext} from "react";//let consume a context
import useFetchAll from "./services/useFetchAll";
import Spinner from "./Spinner";
import { NavLink, useNavigate } from "react-router-dom";
// import { CartContext } from "./cartContext";
import { useCart } from "./cartContext";

// export default function Cart({ cart, updateQuantity }) {
// export default function Cart({ cart, dispatch }) {
export default function Cart() {
  // const {cart,dispatch}=useContext(CartContext);//return items provided on context
  const {cart,dispatch}=useCart();
  const navigate = useNavigate();
  const urls = cart.map((i) => `products/${i.id}`);
  const { data: products, loading, error } = useFetchAll(urls);
  if (cart.length === 0) {
    return (
      <NavLink style={{ color: "black" }} to="/shoes">
        Your Cart is Empty
      </NavLink>
    );
  }
  function renderItem(itemInCart) {
    const { id, sku, quantity } = itemInCart;
    const { price, name, image, skus } = products.find(
      (p) => p.id === parseInt(id)
    );
    const { size } = skus.find((s) => s.sku === sku);

    return (
      <li key={sku} className="cart-item">
        <img src={`/images/${image}`} alt={name} />
        <div>
          <h3>{name}</h3>
          <p>${price}</p>
          <p>Size: {size}</p>
          <p>
            <select
              aria-label={`Select quantity for ${name} size ${size}`}
              // onChange={(e) => updateQuantity(sku, parseInt(e.target.value))}
               onChange={(e) => dispatch({type:"updateQuantity",sku, quantity:parseInt(e.target.value)})}
             //on passe les arguments de la fction sku et quantity
               value={quantity}
            >
              <option value="0">Remove</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>
          </p>
        </div>
      </li>
    );
  }

  if (loading) return <Spinner />;
  if (error) throw error;

  //can use useMemo to keep the calculation if cart is not changed
  // const numItemsInCart = useMemo(cart.reduce((total, item) => total + item.quantity, 0),[cart]);
  const numItemsInCart = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <section id="cart">
      <h1>
        {numItemsInCart === 0
          ? "Your cart is empty"
          : `${numItemsInCart} Item${numItemsInCart > 1 ? "s" : ""} in My Cart`}
      </h1>

      <ul>{cart.map(renderItem)}</ul>
      {cart.length > 0 && (
        <button
          className="btn btn-primary"
          onClick={() => navigate("/checkout")}
        >
          Checkout
        </button>
      )}
    </section>
  );
}
