
function newPrice(currentPrice, discount) {
    if (typeof currentPrice !== "number" || typeof discount !== "number") {
        return "Invalid";
    }
    else if(discount < 0 || discount > 100) {
        return "Invalid";
    }
   else{
     const discountAmount = (currentPrice * discount) / 100;
    const newPrice = currentPrice - discountAmount;
    return newPrice.toFixed(3); 
   }
}       
console.log(newPrice(1000, 20));



