import { addTocart, addValueTocart } from "../data/Cart.js"
import { getDeliveryOption } from "../data/dateTime.js"
import { getProduct } from "../data/products.js"
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { rupees } from "./utils/price.js";
import { placed } from "../data/orderPlaced.js";
// import { tracklist } from "./tracking.js";


let product
let deliveryOption

let orderSummaryHtml =''

addValueTocart(`.js-cart-quantity`);
// let headeSummaryhtml = ''

// console.log(placed)
function renderOrder(placedCart){
placedCart.forEach(order=>{ 
  // console.log(order.orderDate)
  
  
  order.item.forEach(item=>{
    product = getProduct(item.productId)
    // console.log(product)
    // console.log(item.quantity)
    
        deliveryOption = getDeliveryOption(item.deliveryOptionId)
        const deliveryTime = dayjs().add(deliveryOption.deliveryDay,'day').format('MMMM D') 
        // console.log(deliveryTime)
         
       let addCost=0;
       addCost += item.quantity * product.priceCents
        let TotalCost =0
        TotalCost= rupees(addCost)
        let shippingCount = 0
        shippingCount+= deliveryOption.priceCents
        
   let tax = ((TotalCost + shippingCount )*10)/100
   let totalCostrs = TotalCost + shippingCount + tax
    
    
    orderSummaryHtml += `

    <div class="order-container ">

          <div class="order-header">
            <div class="order-header-left-section">
              <div class="order-date">
                <div class="order-header-label">Order Placed:</div>
                <div>${order.orderDate}</div>
              </div>
              <div class="order-total">
                <div class="order-header-label">Total:</div>
                <div>₹${totalCostrs}</div>
              </div>
            </div>

            <div class="order-header-right-section">
              <div class="order-header-label">Order ID:</div>
              <div>${order.orderId}</div>
            </div>
          </div>



            <div class="order-details-grid">
             <div class="product-image-container">
              <img src="${product.image}">
            </div>

            <div class="product-details">
              <div class="product-name">
                ${product.name}
              </div>
              <div class="product-delivery-date">
                Arriving on: ${deliveryTime}
              </div>
              <div class="product-quantity">
                Quantity: ${item.quantity}
              </div>
              <button class=" js-buy-again-button buy-again-button button-primary" data-product-id ="${product.id}">
                <img class="buy-again-icon" src="images/icons/buy-again.png">
                <span class="buy-again-message">Buy it again</span>
              </button>
            </div>

            <div class="product-actions">
              
                <button class=" js-track-package-button track-package-button button-secondary" data-product-id ="${product.id}">
                  Track package
                </button>
            </div>
          </div>

        
          </div>

    

           
    `
})
}
)
// console.log(shippingCount)
document.querySelector('.js-order-container').innerHTML = (placed.length>0)?orderSummaryHtml : `<div style = "color:orange ; font-size : 50px">No Order's Placed!!!!!!!!!!</div>`
// console.log(totalCostrs)
}
// console.log(orderId)

renderOrder(placed)
// console.log(placed)



document.querySelectorAll('.js-buy-again-button').forEach((button)=>{
  button.addEventListener('click',()=>{
  // console.log(button.dataset.productId)
  let productId = button.dataset.productId
        addTocart(productId);
        addValueTocart(`.js-cart-quantity`);
  window.location.href = `checkout.html`
})

})

document.querySelectorAll('.js-track-package-button').forEach((button)=>{
  button.addEventListener('click',()=>{
    let productId = button.dataset.productId
    console.log(productId)
    window.location.href = `tracking.html?productId=${productId}`;
  })
})


let search =document.querySelector(".js-search-bar")
let searchbtn = document.querySelector(".js-search-button")

searchbtn.addEventListener("click", () => {
  let searchValue = search.value.toLowerCase();

  let filteredOrders = placed.filter(order => {
    return order.item.some(item => {
      const product = getProduct(item.productId);
       console.log(item.productId);
    // console.log(product);
      return product.name.toLowerCase().includes(searchValue);
    });
  })

  orderSummaryHtml = '';
  renderOrder(filteredOrders);
});