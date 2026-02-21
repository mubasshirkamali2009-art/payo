console.log('oise ni')
document.getElementById("cashout-btn").addEventListener("click",function(){
    //get   the  agent number and velidate
   const cashoutNumberInput= 
   document.getElementById("cashout-number");
   const cashoutNumber= cashoutNumberInput.value;
   console.log(cashoutNumber)
   if(cashoutNumber.length !=11){
    alert('Invalid Agent Number')
    return
   }
    // get the amount , validate, convert to number
    const cashoutAmountInput= document.getElementById("cashout-amount");
    const cashoutAmoumt = cashoutAmountInput.value;
    console.log(cashoutAmoumt)
    //get the current balance ,  validate, convert to number
 const currentBalance=getbalance();
    //calculate new balance 
    const newBalance = currentBalance - Number(cashoutAmoumt)
    
    if(newBalance<0){
        alert('Insufficient amount')
        return;
    }
   
    console.log('current  balance',newBalance)
    //get the pin and verify
 const cashoutPinInput= document.getElementById("cashout-pin")
const  pin=cashoutPinInput.value;
if(pin === '0000'){
alert('cashout  succesfull');
document.getElementById("balance").innerText=newBalance
}

else{
alert('invalid pin');
return
}
    //if true  show  an alert set balance 
    //flase show anerrror alert  retune
})
