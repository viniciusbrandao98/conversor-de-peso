const pounds = document.getElementById("libras");
const span = document.getElementById("span");
const erro = document.getElementById("erro");

function resultado() {
    const valorPounds = pounds.value;
    const conversaodePeso = (valorPounds * 0.4536);
    span.innerText = conversaodePeso.toFixed(2);
    span.style.color = "black";
    if (valorPounds === "") {
        span.innerText = "";
        erro.innerText = "";
        return;
    }
    if (valorPounds < 0) {
        erro.innerText = "Insira um valor válido";
        span.innerText = "";
        setTimeout(() => {
            erro.innerText = "";
        }, 4000);
    } else {
        const conversaodePeso = (valorPounds * 0.4536);
        span.innerText = conversaodePeso.toFixed(2);
        span.style.color = "black";
    }
};

pounds.addEventListener('input', () => {
    resultado();
    setTimeout(() => {
        pounds.value = "";
        span.innerText = "";
    }, 5000);
})
