const btnInterruptor = document.getElementById("btnInterruptor");
const interruptorTitle = document.getElementById("interruptorTitle");
const btnRed = document.getElementById("btnRed");
const divContainer = document.getElementById("divContainer");
const imgDesaparece = document.getElementById("imgDesaparece");
const textoEspejo = document.getElementById("textoEspejo");
const spanEspejo = document.getElementById("spanEspejo");
const pBig = document.getElementById("pBig");
const btnBig = document.getElementById("btnBig");
const imgAventura = document.getElementById("imgAventura");
const btnPerro = document.getElementById("btnPerro");
const caja = document.getElementById("caja");
const btnCounter = document.getElementById("btnCounter");
const textoCounter = document.getElementById("textoCounter");
const btnAlert = document.getElementById("btnAlert");
const circle = document.getElementById("circle");
const btnSRed = document.getElementById("btnSRed");
const btnSYellow = document.getElementById("btnSYellow");
const btnSGreen = document.getElementById("btnSGreen");
const imgVacia = document.getElementById("imgVacia");
const btnA = document.getElementById("btnA");
const btnB = document.getElementById("btnB");
let numCounter = 0;

// darkMode.className="boton_oscuro"
btnInterruptor.addEventListener("click", () => {
  if (interruptorTitle.innerText == "El interruptor") {
    interruptorTitle.innerText = "";
  } else {
    interruptorTitle.innerText = "El interruptor";
  }
});

btnRed.addEventListener("click", () => {
  divContainer.style.backgroundColor = 'red';
});

imgDesaparece.addEventListener("click", () => {
  imgDesaparece.style.display = "none";
});

textoEspejo.addEventListener("change", () =>{
    spanEspejo.textContent = textoEspejo.value;
});

btnBig.addEventListener("click", () =>{
    pBig.style.fontSize = 50;
});

btnPerro.addEventListener("click", () =>{
    imgAventura.src = "https://nupec.com/wp-content/uploads/2021/12/domestic-cat-EABDSUL-1024x779.jpg";
});

caja.addEventListener("mouseover", () =>{
    caja.style.border="solid 5px green";
});

caja.addEventListener("mouseout", () =>{
    caja.style.border="";
});

btnCounter.addEventListener("click", () =>{
    numCounter = numCounter + 1;
    textoCounter.textContent = numCounter;
});

btnAlert.addEventListener("click", () =>{
    alert(textoEspejo.value);
});

btnSRed.addEventListener("click", () =>{
    circle.style.borderColor = "red";
});
btnSYellow.addEventListener("click", () =>{
    circle.style.borderColor = "yellow";
});
btnSGreen.addEventListener("click", () =>{
    circle.style.borderColor = "green";
});

btnA.addEventListener("click", () =>{
    imgVacia.src = "https://static.vecteezy.com/system/resources/thumbnails/009/273/280/small/concept-of-loneliness-and-disappointment-in-love-sad-man-sitting-element-of-the-picture-is-decorated-by-nasa-free-photo.jpg";
});

btnB.addEventListener("click", () =>{
    imgVacia.src = "";
});