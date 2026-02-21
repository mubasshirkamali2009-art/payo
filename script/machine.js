console.log('machine adeed')
function getValueFromInput(id) {
    const input = document.getElementById(id);
    const value = input.value;
    console.log(id, value);
    return value;
}
function getbalance() {
    const balanceElement = document.getElementById("balance")
    const balance = balanceElement.innerText
    console.log("current balance", Number(balance));
    return Number(balance)
}

//setvalue  on bewbalance on the hweader
function setBalance(value){
    const balanceElement=document.getElementById("balance");
    balanceElement.innerText=value;
}


//   chide all show only button
function showOnly(id){
   
    const addmoney=document.getElementById("add-money");
    const cashout=document.getElementById("Cashout");
    // console.log(`add Money- ${addmoney} , Cashout -  ${cashout}`);
// shobay ke hide koro
addmoney.classList.add("hidden")
cashout.classList.add("hidden")
// idwala element  tumi show koro
const selected = document.getElementById(id);
selected.classList.remove("hidden")
}
