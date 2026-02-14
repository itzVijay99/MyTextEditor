let input=document.querySelector('textarea');
let p=document.querySelector('p');
input.addEventListener("input",function(){
    p.innerText=input.value;
})
