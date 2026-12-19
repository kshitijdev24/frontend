const ipBar = document.getElementById('text')

ipBar.addEventListener('focus', () => {
    console.log("Input tag focused")
})

ipBar.addEventListener('blur', () => {
    console.log("Input blurred")
})

ipBar.addEventListener('input', () => {
    console.dir(ipBar.value)
})

ipBar.addEventListener('change', () => {
    console.dir(ipBar.value)
})