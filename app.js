function tossCoin(){
    let result = document.getElementById("result")
    let tossResult = Math.random() < 0.5 ? "Head" : "Tail";
    result.textContent = "Result: " + tossResult;
}
 