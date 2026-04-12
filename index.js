const pounds = document.getElementById("libras");

function resultado() {
    const valorPounds = pounds.value
    console.log(valorPounds);
};

pounds.addEventListener('input', () => {
    resultado();
    
})
