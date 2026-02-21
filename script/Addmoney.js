console.log('addd  money added')
document.getElementById("add-money-btn").addEventListener("click",function(){
const bankAccount= getValueFromInput("add-money-bank")

if(bankAccount === "Select  a Bank"){
    alert("please select a bank")
    return;
}const accno  = getValueFromInput("add-money-number" );
if(accno.length !=11){
    alert("pleace  enter  right  account  number")
    return;
}
const  amount=getValueFromInput("add-amount")
const newBalance=getbalance() + Number(amount)
console.log(newBalance)
const pin=getValueFromInput("add-money-pin")
if(pin == "0000"){
    alert(`add money  succesfull 
         ${bankAccount} ${amount} BDT
          ${new Date()}`)
    setBalance(newBalance)
}

 else{
        alert("Invalid pin")
        return;
    }
})
