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
  if (interruptorTitle.innerText == "Apagado") {
    interruptorTitle.innerText = "Encendido";
  } else {
    interruptorTitle.innerText = "Apagado";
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

const btnFoto1 = document.getElementById("btnFoto1");
const imgFoto1 = document.getElementById("imgFoto1");
const btnFoto2 = document.getElementById("btnFoto2");
const imgFoto2 = document.getElementById("imgFoto2");
const btnFoto3 = document.getElementById("btnFoto3");
const imgFoto3 = document.getElementById("imgFoto3");
const btnFoto4 = document.getElementById("btnFoto4");
const imgFoto4 = document.getElementById("imgFoto4");
const btnFoto5 = document.getElementById("btnFoto5");
const imgFoto5 = document.getElementById("imgFoto5");

btnFoto1.addEventListener("click", () => {
  imgFoto1.style.display = "block";
  imgFoto2.style.display = "none";
  imgFoto3.style.display = "none";
  imgFoto4.style.display = "none";
  imgFoto5.style.display = "none";
});
btnFoto2.addEventListener("click", () => {
  imgFoto2.style.display = "block";
  imgFoto1.style.display = "none";
  imgFoto3.style.display = "none";
  imgFoto4.style.display = "none";
  imgFoto5.style.display = "none";
});
btnFoto3.addEventListener("click", () => {
  imgFoto3.style.display = "block";
  imgFoto2.style.display = "none";
  imgFoto1.style.display = "none";
  imgFoto4.style.display = "none";
  imgFoto5.style.display = "none";
});
btnFoto4.addEventListener("click", () => {
  imgFoto4.style.display = "block";
  imgFoto2.style.display = "none";
  imgFoto3.style.display = "none";
  imgFoto1.style.display = "none";
  imgFoto5.style.display = "none";
});
btnFoto5.addEventListener("click", () => {
  imgFoto5.style.display = "block";
  imgFoto2.style.display = "none";
  imgFoto3.style.display = "none";
  imgFoto4.style.display = "none";
  imgFoto1.style.display = "none";
});

const selectColors = document.getElementById("selectColors");

selectColors.addEventListener("change", () => {
  selectColors.style.backgroundColor = selectColors.value;
});

const btnVideo1 = document.getElementById("btnVideo1");
const video1 = document.getElementById("video1");
const btnVideo2 = document.getElementById("btnVideo2");
const video2 = document.getElementById("video2");
const btnVideo3 = document.getElementById("btnVideo3");
const video3 = document.getElementById("video3");

btnVideo1.addEventListener("click", () => {
  video1.style.display = "block";
  video2.style.display = "none";
  video3.style.display = "none";
});
btnVideo2.addEventListener("click", () => {
  video2.style.display = "block";
  video1.style.display = "none";
  video3.style.display = "none";
});
btnVideo3.addEventListener("click", () => {
  video3.style.display = "block";
  video2.style.display = "none";
  video1.style.display = "none";
});

const formTitle = document.getElementById("formTitle");
const txtToH1 = document.getElementById("txtToH1");
const btnForm = document.getElementById("btnForm");

btnForm.addEventListener("click", () => {
  formTitle.textContent = txtToH1.value;
});