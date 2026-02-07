/******** Name ********/
const name = "Liya 💖";   // Change if needed
document.getElementById("name").innerText = name;


/******** Typing Effect ********/
const msg = `Dear ${name}, you are my smile, my strength, my forever friend 💕✨ Happy Birthday! 🎂🎉`;

let i = 0;

function typeText(){
  if(i < msg.length){
    document.getElementById("typing").innerHTML += msg[i];
    i++;
    setTimeout(typeText,60);
  }
}


/******** Photos (CHANGE FILENAMES IF NEEDED) ********/
const photos = ["pic1.jpeg", "pic2.jpeg"]; // Put your real file names
let photoIndex = 0;

const slider = document.getElementById("sliderImage");

let sliderStarted = false; // Prevent multiple intervals


/******** Start Surprise ********/
function startShow(){

  // Play music
  document.getElementById("music").play();

  // Reset typing
  document.getElementById("typing").innerHTML = "";
  i = 0;
  typeText();

  // Start hearts
  setInterval(makeHeart, 300);

  // Start fireworks
  setInterval(makeFirework, 1200);

  // Start slideshow only once
  if(!sliderStarted){
    changePhoto(); // Show immediately
    setInterval(changePhoto, 2000); // Change every 2s
    sliderStarted = true;
  }
}


/******** Change Photo ********/
function changePhoto(){

  // Fade out
  slider.style.opacity = 0;

  setTimeout(() => {

    photoIndex = (photoIndex + 1) % photos.length;
    slider.src = photos[photoIndex];

    // Fade in
    slider.style.opacity = 1;

  }, 400);
}


/******** Hearts ********/
const heartBox = document.getElementById("hearts");

function makeHeart(){

  const heart = document.createElement("span");
  heart.innerHTML = "💖";

  heart.style.left = Math.random() * 100 + "vw";

  heartBox.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}


/******** Fireworks ********/
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function makeFirework(){

  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height / 2;

  for(let i = 0; i < 50; i++){

    particles.push({
      x, y,
      dx: (Math.random() - 0.5) * 6,
      dy: (Math.random() - 0.5) * 6,
      life: 80,
      color: `hsl(${Math.random()*360},100%,60%)`
    });
  }
}


function animate(){

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {

    p.x += p.dx;
    p.y += p.dy;
    p.life--;

    ctx.fillStyle = p.color;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();

    if(p.life <= 0){
      particles.splice(i, 1);
    }
  });

  requestAnimationFrame(animate);
}

animate();


/******** Resize ********/
window.addEventListener("resize", () => {

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

});
