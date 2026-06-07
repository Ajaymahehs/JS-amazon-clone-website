import { rupees } from "../JavaScript/utils/price.js";
import { products } from "./products.js";

export let cart = JSON.parse(localStorage.getItem('cart'))

if(!cart){
  cart = [
    // {
//     productId : "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
//     quantity : 2,
//     deliveryOptionId : '1' 
// },
// {
//     productId : "15b6fc6f-327a-4ec4-896f-486349e85a3d",
//     quantity : 2,
//     deliveryOptionId : '2' 
// }
]
}

export function SaveToStorage(){
  localStorage.setItem('cart',JSON.stringify(cart));
  
}

export function addTocart(productId){
  let MatchItem;
    cart.forEach((item)=>{
      if(productId === item.productId){
        MatchItem = item
      }    })

       const selectorElement =
    document.querySelector(`.js-quantity-selector-${productId}`);

  const selector = selectorElement
    ? Number(selectorElement.value)
    : 1;
      if(MatchItem){
        // MatchItem.quantity+= 1;
         MatchItem.quantity+= selector;
      }
      else{
        cart.push({
        productId : productId,
        quantity : selector,
        deliveryOptionId : '1'
                }) 
      }
      // console.log(cart);
      SaveToStorage();
}


export function RemoveFromCart(productId){
      let newCart = [];
      cart.forEach((cartItem)=>{
        if(cartItem.productId !== productId){
        newCart.push(cartItem)
      }
      })
      cart = newCart;
      SaveToStorage();
      updateCart()
}



export function addValueTocart(className){

      let TotalQuantity = 0;
       cart.forEach((item)=>{
    TotalQuantity+=item.quantity
  })
  document.querySelector(`${className}`).innerHTML = `${TotalQuantity}`
}




export function updateCart() {

  SaveToStorage();
  addValueTocart(".js-item-show");
}


export function updatedeliveryOption(productId,deliverOptionId){
  let MatchItem;
    cart.forEach((item)=>{
      if(productId === item.productId){
        MatchItem = item
      }    })

      MatchItem.deliveryOptionId = deliverOptionId
      SaveToStorage()
}