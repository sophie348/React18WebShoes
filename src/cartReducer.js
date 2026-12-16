export default function cartReducer(cart, action) {//cart is current state
  //return the new state
  switch (action.type) {
    case "empty":
      return [];//return the new state
    case "add"://on rajoute{} pour eviter deux fois definir sku dans le meme scope
     { const { id, sku } = action;//parametres de la fonction
      const itemInCart = cart.find((i) => i.sku === sku);

      if (itemInCart) {
        //return new array with the matching item replaced
        return cart.map((i) =>
          i.sku === sku ? { ...i, quantity: i.quantity + 1 } : i
        ); //current item with change quantity
      } else {
        //return new array with the new item appended
        return [...cart, { id, sku, quantity: 1 }]; //id:id
      }}
    case "updateQuantity":
      const { sku, quantity } = action;
      return quantity === 0
        ? cart.filter((i) => i.sku !== sku)
        : cart.map((i) => (i.sku === sku ? { ...i, quantity } : i));

    default:
      throw new Error("Unhandled action" + action.type);
  }
}
