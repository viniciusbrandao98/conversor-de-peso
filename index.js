const pounds = document.getElementById("libras");
const span = document.getElementById("span");


function resultado() {
    const valorPounds = pounds.value;
     const conversaodePeso = (valorPounds * 0.4536);
     span.innerText = conversaodePeso;
     span.style.color = "black";
     
};

pounds.addEventListener('input', () => {
    resultado();
    setTimeout(() => {
       pounds.value = "";
       span.innerText = "";
    }, 5000);
})
