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
console.log(finalScore({right: 80, wrong: 20, skip: 0}));



