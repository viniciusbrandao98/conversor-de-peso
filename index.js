const pounds = document.getElementById("libras");
const span = document.getElementById("span");

function resultado() {
    const valorPounds = pounds.value;
    span.innerText = valorPounds;
    
};

pounds.addEventListener('input', () => {
    resultado();
})
