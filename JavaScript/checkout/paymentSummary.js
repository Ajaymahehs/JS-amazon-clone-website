import {cart} from '../../data/Cart.js'
import { getDeliveryOption } from '../../data/dateTime.js';
import { placed, SaveToOrderPlaced } from '../../data/orderPlaced.js';
import { getProduct } from '../../data/products.js'
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { rupees } from '../utils/price.js';


export function renderPaymentSummary(){
    let productPriceCount =0;
    let shippingPrice = 0;
    let productTotal = 0;
    let TotalCount = 0;
    let productId
     cart.forEach((item)=>{
      productId = item.productId
        const product = getProduct(item.productId)
        productPriceCount += product.priceCents * item.quantity
           TotalCount = rupees(productPriceCount)
        const deliveryOption = getDeliveryOption(item.deliveryOptionId)
        shippingPrice += deliveryOption.priceCents;

        productTotal += item.quantity
    })

    let totalBeforeTax = TotalCount+shippingPrice  
    let AfterTax = (totalBeforeTax  * 10)/100
       let totalPrice = totalBeforeTax + AfterTax
     
     let paymentSummaryHtml = `
        <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (${productTotal}):</div>
            <div class="payment-summary-money">₹${TotalCount}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">₹${shippingPrice}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">₹${totalBeforeTax}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">₹${AfterTax}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">₹${totalPrice}</div>
          </div>

          <button class="place-order-button button-primary js-place-order-button">
            Place your order
          </button>`

          document.querySelector('.js-payment-summary').innerHTML = paymentSummaryHtml
          document.querySelector('.js-place-order-button').addEventListener('click',()=>{
            
            if(cart.length > 0){ 
             
              
            placed.push({item : [...cart],
              orderDate : dayjs().format('MMMM DD'),
              orderId : crypto.randomUUID()
            })
         
            console.log(placed)
            SaveToOrderPlaced()
            localStorage.removeItem('cart')
            
            console.log(productId)
             window.location.href = `tracking.html?productId=${productId}`;
            }
          })
    }   

