import React, { useState, useReducer, useEffect } from "react";
import "./App.css";
import Footer from "./Footer";
import Header from "./Header";
import Products from "./Products";
import { Routes, Route } from "react-router-dom";
import Detail from "./Detail";
import Cart from "./Cart";
import Checkout from "./Checkout";
import cartReducer from "./cartReducer";
import { CartContext } from "./cartContext";

// let initialCart;

//     try{
//       initialCart= JSON.parse(localStorage.getItem("cart")) ?? [];//if left is null return right
//     }catch{
//       console.error("The cart could not be parsed into JSON");
//       initialCart= [];
//     }

export default function App() {
  //const [cart, setCart] = useState([]);
  // const [cart, setCart] = useState(()=>{
  //   try{
  //     return JSON.parse(localStorage.get Item("cart")) ?? [];//if left is null return right
  //   }catch{
  //     console.error("The cart could not be parsed into JSON");
  //     return [];
  //   }
  // });//only evaluated once because it is a fction

  // const [cart, setCart] = useReducer(cartReducer,initialCart);
  //  const [cart, dispatch] = useReducer(cartReducer,initialCart);

  // useEffect(()=>localStorage.setItem("cart",JSON.stringify(cart)),[cart]);

  // function addToCart(id, sku) {
  //   setCart((items) => {
  //     const itemInCart = items.find((i) => i.sku === sku);
  //     //itemInCart.quantity++//not do that
  //     if (itemInCart) {
  //       //if in cart
  //       //return new array with the matching item replaced
  //       return items.map((i) =>
  //         i.sku === sku ? { ...i, quantity: i.quantity + 1 } : i
  //       ); //current item with change quantity
  //     } else {
  //       //return new array with the new item appended
  //       return [...items, { id, sku, quantity: 1 }]; //id:id
  //     }
  //   });
  // }

  // function updateQuantity(sku, quantity) {
  //   setCart((items) => {
  //     return items.map((i) => (i.sku === sku ? { ...i, quantity } : i));
  //   });
  // }

  //  function updateQuantity(sku, quantity) {
  //   setCart((items) => {
  //     return quantity === 0
  //       ? items.filter((i) => i.sku !== sku)
  //       : items.map((i) => (i.sku === sku ? { ...i, quantity } : i));
  //   });
  // }

  // function emptyCart(){
  //   setCart([]);
  // }

  return (
    //passed as an object,<CartContext.Provider value={{cart,dispatch}}>dans <>
    <>
      <div className="content">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<h1>Welcome to Carved Rock Fitness</h1>} />
            <Route path="/:category" element={<Products />} />
            <Route
              path="/:category/:id"
              // element={<Detail addToCart={addToCart} />}
              //  element={<Detail dispatch={dispatch} />}
              element={<Detail />}
            />
            <Route
              path="/cart"
              // element={<Cart cart={cart} updateQuantity={updateQuantity} />}
              //  element={<Cart cart={cart} dispatch={dispatch} />}
              element={<Cart />}
            />
            {/* <Route path="/checkout" element={<Checkout cart={cart} emptyCart={emptyCart}/>}> */}
            {/* <Route path="/checkout" element={<Checkout cart={cart} dispatch={dispatch}/>}> */}
            <Route path="/checkout" element={<Checkout />}></Route>
          </Routes>
        </main>
      </div>
      <Footer />
    </>
  );
}
