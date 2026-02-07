//Problem-01: New Price for Eid Sale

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

//Problem-02: OTP Validation for Zapshift

function validOtp(otp) {
       if(typeof otp ==="string"){
        if(otp.length===8 && otp.startsWith("ph-")){
        return true;
         }
        else{
            return false;
        }
       }
         else{
            return "Invalid";
         }
}


//Problem-03: BCS Final Score Calculator

function finalScore(omr) {
    let score = 0;
    for(let value in omr){
        score += omr[value];
    }
   if(score===100){
    let mark=Math.round(omr.right-(omr.wrong*0.5));
    return mark;
   }
    else{
        return "Invalid";
    }   
}

//Problem-04: Upcoming Gono Vote

function gonoVote(array) {
    if(Array.isArray(array)){
        let ha = 0;
        let na = 0;
        for(let vote of array){
            if(vote === "ha"){
                ha++;
            }
            else if(vote === "na"){
                na++;
            }
        }

        if(ha > na){
            return true;
        }
        else if(ha === na){
            return "equal";
        }
        else{
            return false;
        }   
}
    else{
        return "Invalid";
    }   

}


//Problem-05: Text Analyzer for an AI Company

function analyzeText(str) {

    if(typeof str === "string"){
        let words = str.split(" ");

        let longWords = "";
        for(let word of words){
            if(word.length > longWords.length){
                longWords = word;
            }
        }
        let totalCharacters= words.join("").length;
        if(longWords === "" && totalCharacters === 0){
             return "Invalid";
        }
        else{
            return {
                longwords: longWords,
                token: totalCharacters
            }   
        }
}
else{
    return "Invalid";
}

}