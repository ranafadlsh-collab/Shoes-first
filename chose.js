

let dropdownBtn= document.querySelector('#dropdown-btn');
let dropdownItems= document.querySelector('#dropdown-items')
dropdownBtn.addEventListener('click' , function(){
    dropdownItems.classList.toggle('show')
})

let toggleMode = document.querySelector('#mode');

toggleMode.addEventListener('click' , ()=> {
  document.body.classList.toggle('dark')  
})


let favoriteButtons = document.querySelectorAll(".favorite-btn");
let wishlistCount = document.querySelector("#wishlistCount");

let favorites = new Set();

favoriteButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
     let icon = button.querySelector("i");

        if (favorites.has(index)) {
    
            favorites.delete(index);
            button.classList.remove("active");

            if (icon) {
                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");
            }
        } else {
          
            favorites.add(index);
            button.classList.add("active");

            if (icon) {
                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");
            }
        }

        wishlistCount.innerHTML = favorites.size;
    });
});

let showMdel= document.getElementById('showModal')
let overlayModel= document.querySelector('.overlay')
let closeBtn = document.querySelector("#closeBtn")

showMdel.addEventListener('click' , function () {
    overlayModel.classList.add('show');
})
closeBtn.addEventListener('click' , function () {
    overlayModel.classList.remove('show');
})


let form=document.querySelector("#form");
let inputs = form.querySelectorAll("#form input");

form.addEventListener('submit' , function(event){
    inputs.forEach((input)=>{
        if(input.value==""){
          event.preventDefault();
          input.style.border="2px solid red";
          
        }
    })
 })


let topbtn= document.querySelector('#top1')

window.addEventListener('scroll' , ()=>{
  if(window.scrollY >= 200){
  topbtn.style.visibility='visible'
  }else{
    topbtn.style.visibility='hidden'
  }
})
 topbtn.addEventListener('click' , ()=>{
  window.scrollTo({
    top:0 ,
    behavior:'smooth',


  })
 })
  
 let timer = document.getElementById('timer')
 let time = 10 ;
 let counter =  setInterval(() =>{
   time--;
   timer.innerHTML = time;
   if(time==0){
    clearInterval(counter)
   }

 }, 1000)
