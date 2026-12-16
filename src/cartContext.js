import React,{ useReducer ,useEffect,useContext} from "react";
import cartReducer from "./cartReducer";

// export const CartContext=React.createContext(null);
const CartContext=React.createContext(null);
let initialCart;

    try{
      initialCart= JSON.parse(localStorage.getItem("cart")) ?? [];//if left is null return right
    }catch{
      console.error("The cart could not be parsed into JSON");
      initialCart= [];
    }

export function CartProvider(props){
     const [cart, dispatch] = useReducer(cartReducer,initialCart);
      useEffect(()=>localStorage.setItem("cart",JSON.stringify(cart)),[cart]);
      const contextValue={
        cart,
        dispatch
      }
     
    return <CartContext.Provider value={contextValue}>{props.children}</CartContext.Provider>
}
//create a custom hook to make it easy to consume the context
export function useCart(){
  const context=useContext(CartContext);
  if(!context){//in index.js
    throw new Error("usecart must be used within a CartProvider,wrap a parent provider in CartProvider to fix this error");
  }
  return context;
}