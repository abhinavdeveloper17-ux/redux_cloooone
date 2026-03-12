export function addToCart(payload) {
  return {
    type: "add-cart",
    payload: payload,
  };
}

export function removeFromCart(payload) {
  return {
    type: "remove-cart",
    payload: payload,
  };
}
