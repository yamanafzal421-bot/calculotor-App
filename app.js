



function inputvalue(value){

    var input = document.getElementById("input")
    console.log("Value" , value)
    input.value  += value



}




function equal(value){
    
    var input = document.getElementById("input")
    var vall = eval(input.value)
    console.log("value" , vall)
    input.value = vall


}


function allClear(){
 
    var input = document.getElementById("input")

    input.value = ""

}



function clearone(value){

    var input = document.getElementById("input")
    console.log("input" , input.value)
    var copyValue = input.value.slice(0 , -1)
    input.value = copyValue



}