const parent = document.getElementById('parent');

parent.addEventListener('click', (e) => {
    if (e.target.nodeName == "MAIN") {
        return
    }
    alert(e.target.innerText+" added to the cart")
})