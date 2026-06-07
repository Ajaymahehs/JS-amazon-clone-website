 export const deliverOption = [{
    id : '1',
    deliveryDay : '7',
    priceCents : 0
},

{
    id : '2',
    deliveryDay : '3',
    priceCents : 30 
},

{
    id : '3',
    deliveryDay : '1',
    priceCents : 90 
}
]


export function getDeliveryOption(deliveryOptionId){
    let deliveryOption
     deliverOption.forEach((option)=>{
    if(option.id==deliveryOptionId)
    deliveryOption = option
    })
    return deliveryOption
}