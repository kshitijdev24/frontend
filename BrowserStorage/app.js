// localStorage.setItem("name", "kshitij");
// localStorage.setItem("age", "24");
// localStorage.setItem("city", "Noida");
// localStorage.setItem("role", "SDE-I");


// console.log(localStorage.length)

// console.log(localStorage.age)
// console.log(localStorage.getItem("city"))

// localStorage.clear()
// localStorage.removeItem("city")

const darkBtn = document.getElementById('darkBtn')
const lightBtn = document.getElementById('lightBtn')

const heading = document.getElementById('content')

darkBtn.addEventListener('click', () => {
    document.body.style.backgroundColor = 'black'
    heading.style.color = 'white'
    localStorage.setItem('theme','dark')
})


