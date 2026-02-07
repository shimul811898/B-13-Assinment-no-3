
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
// console.log(gonoVote(["ha", "na", "ha"])); // true








