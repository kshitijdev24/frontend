// const head1 = document.getElementById('heading1')
// console.dir(head1)

// const head2 = document.getElementsByClassName('heading2')
// console.log(head2)

// const allHeadings = document.getElementsByTagName('h1');
// console.log(allHeadings)

// const qs1 = document.querySelector('#heading1');
// console.log(qs1)

// const qs2 = document.querySelector(".heading2");
// console.log(qs2)

// const qs3 = document.querySelectorAll("#heading1");
// console.log(qs3)

const box = document.getElementById("box");

box.style.backgroundColor = "red";

const outerbox = document.getElementById('outerbox');

console.log(outerbox.innerText)
console.log(outerbox.innerHTML)
console.log(outerbox.textContent)

const box2 = document.getElementById('box-2');
const box3 = document.getElementById("box-3");
const box4 = document.getElementById("box-4");
box2.innerHTML = "<ul><li>Apple</li></ul>";
box3.textContent ="<li>Banana</li>";
box4.innerText = "<li>chikoo</li>";

const b = document.getElementById('box-5');
b.style.backgroundColor = 'red';
b.style.border = '2px solid black';

const bid = b.getAttribute('id')
console.log(bid)

const styling = b.getAttribute('style');
console.log(styling)

b.setAttribute("class", "boxing5")

const pTag = document.createElement('p');
pTag.innerText = "hello world"

const box6 = document.getElementById("box-6")
box6.appendChild(pTag)