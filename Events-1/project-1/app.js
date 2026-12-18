// const darkbtn = document.getElementById('dark');
// const lightbtn = document.getElementById('light');

// darkbtn.addEventListener('click', () => {
//     const body = document.getElementsByTagName('body')[0];
//     body.style.backgroundColor = 'darkblue';
//     body.style.color = 'white';

// })

// lightbtn.addEventListener('click', () => {
//     const body = document.getElementsByTagName('body')[0];
//     body.style.backgroundColor = 'white';
//     body.style.color = 'black';
// })

const btn = document.getElementById('btn');
const body = document.getElementsByTagName('body')[0];
btn.addEventListener('click', () => {
    if (btn.innerText.toLowerCase() == 'dark mode') {
        body.style.backgroundColor = 'darkblue';
        body.style.color = 'white';
        btn.innerText = 'Light Mode';
    }
    else {
        body.style.backgroundColor = 'white';
        body.style.color = 'black';
        btn.innerText = 'Dark Mode';
    }
})