const titleInput = document.getElementById('title');
const descriptionInput = document.getElementById('desc');
const addButton = document.getElementById('btn');
const TaskList = document.getElementById('display');

const data = JSON.parse(localStorage.getItem("tasks")) ?? [];
for (let item of data) {
    const card = document.createElement('article');
    card.classList.add('card');

    const textBox = document.createElement('div');
    textBox.classList.add('textBox');

    const btnBox = document.createElement('div');
    btnBox.classList.add('btnBox');

    const titleBar = document.createElement('p')
    titleBar.classList.add('titleBar')

    const descBox = document.createElement('p')
    descBox.classList.add('descBox')

    const delBtn = document.createElement('button')

    delBtn.addEventListener('click', () => {
        card.remove()
    })

    const isCompletedCheckBox = document.createElement('input')
    isCompletedCheckBox.type = 'checkbox'
    isCompletedCheckBox.classList.add('isCompletedCheckBox')

    isCompletedCheckBox.addEventListener('input', (e) => {

        if (e.target.checked) {
            titleBar.style.textDecoration = 'line-through';
            descBox.style.textDecoration = 'line-through';
        }
        else {
            titleBar.style.textDecoration = 'none';
            descBox.style.textDecoration = 'none';
        }
    })

    titleBar.innerText = item.title
    descBox.innerText = item.desc
    delBtn.innerText = 'X'

    textBox.append(titleBar, descBox)
    btnBox.append(delBtn, isCompletedCheckBox)
    card.append(textBox, btnBox)
    TaskList.append(card)

}

addButton.addEventListener('click', () => {
    if (!titleInput.value.trim() || !descriptionInput.value.trim()) {
        alert('please enter all the details')
        return
    }
    const card = document.createElement('article');
    card.classList.add('card');

    const textBox = document.createElement('div');
    textBox.classList.add('textBox');

    const btnBox = document.createElement('div');
    btnBox.classList.add('btnBox');
    
    const titleBar = document.createElement('p')
    titleBar.classList.add('titleBar')

    const descBox = document.createElement('p')
    descBox.classList.add('descBox')

    const delBtn = document.createElement('button')
    
    delBtn.classList.add('delBtn')
    delBtn.addEventListener('click', () => {
        card.remove()
    })

    const isCompletedCheckBox = document.createElement('input')
    isCompletedCheckBox.type='checkbox'
    isCompletedCheckBox.classList.add('isCompletedCheckBox')

    isCompletedCheckBox.addEventListener('input', (e) => {
    
        if (e.target.checked) {
            titleBar.style.textDecoration = 'line-through';
            descBox.style.textDecoration = 'line-through';
        }
        else {
            titleBar.style.textDecoration = 'none';
            descBox.style.textDecoration = 'none';
        }
    })

    titleBar.innerText=titleInput.value.trim()
    descBox.innerText = descriptionInput.value.trim()
    delBtn.innerText = 'X'
    
    textBox.append(titleBar, descBox)
    btnBox.append(delBtn,isCompletedCheckBox)
    card.append(textBox, btnBox)
    TaskList.append(card)

    
    data.push({
        title: titleInput.value.trim(),
        desc: descriptionInput.value.trim(),
        isComplete:false
    })
    
    localStorage.setItem("tasks",JSON.stringify(data))

    titleInput.value = ''
    descriptionInput.value=''
})