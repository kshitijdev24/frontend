const form = document.getElementById('form')
const username = document.getElementById('un')

username.addEventListener("input", (e) => {
    console.log(e.target)
})

form.addEventListener('submit', (e) => {
    console.log(e.preventDefault())
})