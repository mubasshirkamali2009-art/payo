console.log('meyn i comeing')
document.getElementById("login-btn").addEventListener("click",
    function(){
//get the mobile number  input
const numberInput=document.getElementById("input-mobilenumber")
const contectNumber= numberInput.value;
console.log(contectNumber)
//get the pin numbet input
const pinInput= document.getElementById("input-pinNumbere")
const   pin=pinInput.value;
console.log(pin)
// match the  mobile & pin number \
if(contectNumber=='01328287689' && pin=='0000'){
    alert('login success');
    window.location.assign("/home.html")
}else{
    alert('youre not allowed ');
    return
}
//if true alart and homepage
//if false alart and return user
    }
)