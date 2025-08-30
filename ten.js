var c=document.getElementById("Result")
var uw=document.getElementById("underweight")
var nor=document.getElementById("normal")
var ow=document.getElementById("overweight")
var ob=document.getElementById("obese")
function calculate(){
    let a=document.getElementById('weight').value
    let b=document.getElementById('height').value
    a=parseInt(a)
    b=parseInt(b)
    b=b/100
    c.innerText=(a/(b*b)) 
     if(c.innerText <=18.5){
        console.log("underweight");
        c.innerText="underweight"  
        c.style.color="orange"
        uw.style.display="block"     
        nor.style.display="none"
        ow.style.display="none"
        ob.style.display="none"
     }
     else if (c.innerText>=18.5 && c.innerText<=24.9){
        console.log("normal");
        c.innerText="normal"  
        c.style.color="green" 
        nor.style.display="block"
        uw.style.display="none"
        ow.style.display="none"
        ob.style.display="none"
     }
     else if(c.innerText>=25 && c.innerText<=39){   
        console.log("over weight");
        c.innerText="overweight"
        c.style.color="yellow"   
        ow.style.display="block"
        uw.style.display="none"
        nor.style.display="none"
        ob.style.display="none"
     }
     else{
        console.log("obese");
        c.innerText="obese"   
        c.style.color="red"
        ob.style.display="block"
        uw.style.display="none"
        nor.style.display="none"
        ow.style.display="none"
  
     }
}