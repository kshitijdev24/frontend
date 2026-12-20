const inpt = document.getElementById('inpt');
const btn = document.getElementById('btn');
const list = document.getElementById('list');
const delbtn = document.getElementById('del');
const box = document.getElementById('box');

btn.addEventListener('click', () => {
    if (!inpt.value) {
        alert('Please enter some text')
        return
    }
    // console.log(inpt.value)
    // list.innerHTML=list.innerHTML+`<li>${inpt.value}</li>`
    const listItem = document.createElement('li');
    listItem.innerText = inpt.value;
    list.append(listItem)

    listItem.addEventListener('click', () => {
        listItem.remove()
    })

    inpt.value=""
})

delbtn.addEventListener('click', () => {
    box.remove()
})