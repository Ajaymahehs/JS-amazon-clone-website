import { addValueTocart, cart ,RemoveFromCart, SaveToStorage, updateCart, updatedeliveryOption } from '../../data/Cart.js';
import { getProduct, products } from "../../data/products.js";
import { rupees } from "../utils/price.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { deliverOption, getDeliveryOption } from "../../data/dateTime.js";
import { renderPaymentSummary } from './paymentSummary.js';

export function renderSummary(){

let cartSummary='';
cart.forEach((cartItem)=>{
let productId = cartItem.productId

const matchProduct = getProduct(productId)

    let deliveryOptionId = cartItem.deliveryOptionId
    let deliveryOption = getDeliveryOption(deliveryOptionId)

    const today = dayjs()
    const deliveryTime = today.add(deliveryOption.deliveryDay,'day').format('dddd, MMMM D') 

    cartSummary+=`<div class="cart-item-container js-cart-item-container-${matchProduct.id}">
            <div class="delivery-date">
              Delivery date: ${deliveryTime}
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${matchProduct.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchProduct.name}
                </div>
                <div class="product-price">
                  ₹${rupees(matchProduct.priceCents)}
                </div>
                <div class="product-quantity">
                <span>Quantity : </span>
                <button class="js-decrement" data-product-id=${matchProduct.id}>-</button>
                  <span class="quantity-label js-quantity-label-${matchProduct.id}">${cartItem.quantity}</span>
                <button class="js-increment" data-product-id=${matchProduct.id}>+</button>
                <div>
                    
                  </div>
                  <span class="Update-quantity-link link-primary js-update-link" >
                   <a href = "../amazon.html"> Update </a>
                  </span>
                  <span class="delete-quantity-link link-primary js-delete-link" data-product-id=${matchProduct.id}>
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
               ${deliverOptionHtml(matchProduct,cartItem)}
              </div>
            </div>
          </div>`
});



function deliverOptionHtml(matchProduct,cartItem){
  let html =''
  deliverOption.forEach((deliverOption)=>{
    
    const today = dayjs()
    const deliveryTime = today.add(deliverOption.deliveryDay,'day').format('dddd, MMMM D') 

    const priceString = deliverOption.priceCents===0 ? `FREE` : `₹${deliverOption.priceCents} -`


    const isChecked = deliverOption.id === cartItem.deliveryOptionId


   html+= ` <div class="delivery-option js-delivery-option"
            data-product-id = '${matchProduct.id}'
            data-deliver-option-id = '${deliverOption.id}'>
                  <input type="radio" 
                  ${isChecked ? 'checked' : ''}
                    class="delivery-option-input"
                    name="delivery-option-${matchProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      ${deliveryTime}
                    </div>
                    <div class="delivery-option-price">
                      ${priceString} Shipping
                    </div>
                  </div>
                </div>`
  })
  return html
}



document.querySelector(".js-order-summary").innerHTML = `${cartSummary}`

document.querySelectorAll(".js-delete-link").forEach((link)=>{
   
    link.addEventListener('click',()=>{
        let productId = link.dataset.productId
        RemoveFromCart(productId)
      let removeContainer = document.querySelector(`.js-cart-item-container-${productId}`);
    //   console.log(removeContainer);
       removeContainer.remove();
       renderPaymentSummary()
    });
})


addValueTocart(".js-item-show")


  cart.forEach((item)=>{
    document.querySelectorAll(".js-decrement").forEach((btn)=>{
  let productId = btn.dataset.productId
  if(productId === item.productId){
  btn.addEventListener('click',()=>{
    if(item.quantity != 1){
       item.quantity -= 1
      document.querySelector(`.js-quantity-label-${productId}`).innerHTML = `${item.quantity}`
      renderPaymentSummary()
  
    }else if(item.quantity ==1) {
        RemoveFromCart(productId) 
        let removeContainer = document.querySelector(`.js-cart-item-container-${productId}`);
        removeContainer.remove(); 
        renderPaymentSummary()        
    }
        updateCart()
    
  })}
})


  document.querySelectorAll(".js-increment").forEach((btn)=>{
    let productId = btn.dataset.productId
    if(productId === item.productId){
      btn.addEventListener('click' , ()=>{
        item.quantity += 1
        document.querySelector(`.js-quantity-label-${productId}`).innerHTML = `${item.quantity}`     
        updateCart() 
        renderPaymentSummary()
      })
    }
  })
})


updateCart()


document.querySelectorAll('.js-delivery-option').forEach((element)=>{
  
  element.addEventListener('click',()=>{
    let {productId , deliverOptionId} = element.dataset
    updatedeliveryOption(productId,deliverOptionId)
    renderSummary()
    renderPaymentSummary()
  });
  
});

}

