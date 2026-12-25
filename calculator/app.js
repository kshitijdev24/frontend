const parent = document.getElementById('keypad')
const expression = document.getElementById('expression')
const result=document.getElementById('result')
parent.addEventListener('click', (e) => {
    if (e.target.nodeName == 'DIV') return
    
    if (e.target.classList.contains("num")) {
       expression.innerText+=e.target.innerText 
    }

    if (e.target.classList.contains("op")) {
      
        if(expression.innerText=="")return

        let temp = expression.innerText[expression.innerText.length - 1]
        if (temp == ".") {
            expression.innerText=expression.innerText.slice(0,expression.innerText.length-1)
        }

        if (["+", "-", "*", "/", "%", "**"].includes(temp)) {
            expression.innerText = expression.innerText.slice(0, expression.innerText.length - 1) + e.target.innerText
            return 
        }
        if (e.target.innerText == "=") {
            //solve
            const ans = eval(expression.innerText)
            result.innerText=ans
            
        }
        expression.innerText+=e.target.innerText
    }

    if (e.target.classList.contains("clr"))
    {
        if (e.target.innerText == "AC") {
            expression.innerText=""
        }
        else {
            expression.innerText=expression.innerText.slice(0,expression.innerText.length-1)
        }
    }

    if (e.target.classList.contains("deci")) {
        if (expression.innerText =="") {
            expression.innerText="0."
        }
        
        let temp = expression.innerText[expression.innerText.length - 1]
        if (["+", "-", "*", "/", "%", "**"].includes(temp)) {
            expression.innerText+="0."
        }

        let arr = expression.innerText.split(/\*\*|[+\-*/%^]/)
        
        if (!arr[arr.length - 1].includes(".")) {
            expression.innerText+="."
        }
    }
    
})