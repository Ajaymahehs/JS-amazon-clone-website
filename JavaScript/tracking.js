import { getDeliveryOption } from "../data/dateTime.js";
import { getOrderTrack} from "../data/orderPlaced.js"
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { getProduct } from "../data/products.js"
import { addValueTocart } from "../data/Cart.js";


const params = new URLSearchParams(window.location.search);
const productId = params.get('productId');

console.log(productId);
let product = getOrderTrack(productId)
console.log(product)

let data = getProduct(productId)
console.log(data)

addValueTocart(".js-cart-quantity")

let trackSumaryHtml = ''
let deliveryOption
    console.log(product.item)
    product.item.forEach((item)=>{
        deliveryOption = getDeliveryOption(item.deliveryOptionId)
        const deliveryTime = dayjs().add(deliveryOption.deliveryDay,'day').format('MMMM D') 



        trackSumaryHtml = 
        `<div class="delivery-date">
          Arriving on ${deliveryTime}
          </div>

          <div class="product-info">
            ${data.name}
          </div>

          <div class="product-info">
            Quantity: ${item.quantity}
          </div>

          <img class="product-image" src="${data.image}">`

        })

     

    document.querySelector('.js-delivery-date').innerHTML = trackSumaryHtml
