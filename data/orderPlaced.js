
export function getOrderTrack(productId){
          let matchProduct
          placed.forEach((product)=>{
            product.item.forEach((order)=>{
                if(order.productId=== productId)
              matchProduct = product
          })
            })
            
          return matchProduct
}




export let placed = JSON.parse(localStorage.getItem('placedItem'))
if(!placed)
    placed =[]  
export function SaveToOrderPlaced(){
    localStorage.setItem('placedItem',JSON.stringify(placed));
}



console.log(placed)