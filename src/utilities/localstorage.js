// kono akta item shoping card a asa ki ra amra chack kore dekte chai 
const getStoredCart = () => {
   const storedCartString = localStorage.getItem('cart')
   // jode ata thake (if)
   if(storedCartString){
      return JSON.parse(storedCartString)
   }
   return [];

}
// kono akta item jode  store korte cheao  
const saveCartToLS = cart => {
   const cartStringified = JSON.stringify(cart);
   localStorage.setItem('cart',cartStringified);
}

// jode kono akta item save korte chai tahole 
const addToLS = id =>{
  const cart = getStoredCart();   // jode element pai tahole [,,,] ar na hole [] empty deba  
   cart.push(id);
   // save to local storage 
   saveCartToLS(cart);
}
export{addToLS, getStoredCart}