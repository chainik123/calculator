function calculate(operation) {
    let a = parseFloat(document.getElementById("num1").value)
    let b = parseFloat(document.getElementById("num2").value)
    let result;

    if(isNaN(a) || isNaN(b)) {
        result = "Будь-ласка, введи обидва числа!"
    } else {
        switch(operation) {
            case '+':
            result = a + b;
            break;
                
            case '-':
            result = a - b;
            break;
                  
            case '*':
            result = a * b;
            break;
                  
            case '/':
            result = b !== 0 ? a / b : "Ділити на 0 не можна!";
            break;
                
            case '%':
            result = a / 100 * b ;
            break;
        
        }
    }
    document.getElementById('result').textContent = "Результат " + result;
}