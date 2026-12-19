const inpt = document.getElementById('inpt');
const btn = document.getElementById('btn');
const list = document.getElementById('list');

btn.addEventListener('click', () => {
    if (!inpt.value) {
        alert('Please enter some text')
        return
    }
    console.log(inpt.value)
    list.innerHTML=list.innerHTML+`<li>${inpt.value}</li>`
})