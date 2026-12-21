const parent = document.getElementById('parent')
const middle = document.getElementById('middle')
const child = document.getElementById('child')

parent.addEventListener('click', () => {
    console.log('parent is clicked');
}, true)

middle.addEventListener('click', () => {
    console.log('middle is clicked')
}, false)

child.addEventListener('click', () =>{
    console.log('child is clicked')
},true)