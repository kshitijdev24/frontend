// const parent = document.getElementById('parent')
// const c3 = document.getElementById('c3')

// c3.parentNode.style.border='2px solid gold'
// parent.children[0].style.backgroundColor='red'

// console.log(parent.lastChildNode)

const item = document.getElementById("item")
console.log(item.closest("ul"))
console.log(item.nextSibling)
console.log(item.nextElementSibling)
console.log(item.previousElementSibling)
console.log(item.parentElement)

const list = document.getElementById('list')
console.log(list.firstElementChild)
console.log(list.lastElementChild)