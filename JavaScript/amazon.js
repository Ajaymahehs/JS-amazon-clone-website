import { cart , addTocart, addValueTocart, SaveToStorage } from "../data/Cart.js";
import { products } from "../data/products.js";
import { rupees } from "./utils/price.js";

let productHtml = ''

  

function renderValue(productTofilter){
  productHtml = ''
   productTofilter.forEach((product)=>{
    productHtml+= `<div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src=${product.image}>
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars *10}.png">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            ₹${rupees(product.priceCents)}
          </div>

          <div class="product-quantity-container">
            <select class="js-quantity-selector-${product.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart js-added-to-cart-${product.id}">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart " data-product-id ="${product.id}">
            Add to Cart
          </button>
        </div>`
        // console.log(productHtml)
})






function displayToCart(productId){
  const cartDisp = document.querySelector(`.js-added-to-cart-${productId}`)
      cartDisp.classList.add("active")

    setTimeout(()=>cartDisp.classList.remove("active"),5000)
}

addValueTocart(`.js-cart-quantity`);

document.querySelector(".js-products-grid").innerHTML=productHtml;

document.querySelectorAll(".js-add-to-cart").forEach((button)=>{
  button.addEventListener('click',()=>{
    
    const productId = button.dataset.productId;

      addTocart(productId);
      addValueTocart(`.js-cart-quantity`);
      displayToCart(productId)
})
})

}
  // console.log(products)
 renderValue(products)

 let search = document.querySelector(".js-search-bar")
  let searchbtn = document.querySelector(".js-search-button")

search.addEventListener('keydown',(event)=>{
  if(event.key === "Enter")
  {
    searchbtn.click()
  }
})



search.addEventListener('input', () => {
  if (search.value.trim() === '') {
    renderValue(products);
  }
});



  searchbtn.addEventListener('click',()=>{
    let searchValue = search.value.toLowerCase();
      
    let filterProduct = products.filter((product)=>{
        return product.name.toLowerCase().includes(searchValue) || product.keywords.some(keyword => keyword.toLowerCase().includes(searchValue))
  })
    // console.log(filterProduct)
     renderValue(filterProduct)
  })

