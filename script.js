// console.log(document.getElementById('title'));

// console.log(document.getElementsByClassName('text'));

// console.log(document.getElementsByTagName('p'));

// console.log(document.querySelector('p'));

// console.log(document.querySelectorAll('p'));

// console.log(document.querySelector('#title'));

// console.log(document.querySelector('h1'));

// console.log(document.querySelector('.text'));

// document.querySelector("#title").innerHTML = "Welcome"

// document.querySelector("#title").textContent = "my name is gagan"

// console.log(document.getElementById('title').classList.add("tool"));
//
// console.log(document.getElementById('title').classList.remove("tool"));

// console.log(document.getElementById('title').classList.toggle("tool"));

// console.log(document.getElementById('title').classList.contains("tool"));


let btn = document.getElementById('btn')

let box = document.getElementById('box')

btn.addEventListener("click", () =>{
    box.classList.toggle("hidden")
})



