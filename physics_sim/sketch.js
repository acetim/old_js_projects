let drawsteps = false
let prevx = [];
let prevy = [];
let canvassize = 400;

let particle;
const damp = 0.99;
const r = 20;

function setup() {
  createCanvas(canvassize, canvassize);

  particles = []
  for(let i =0;i<10;i++){
    particles.push(new Particle(200,200,random(-10,10),random(-10,10),0,0.3))
  }
    
}

function draw() {
 
  
  
  background(41, 44, 52);
  for(let i =0;i<particles.length;i++){
  
  particles[i].edges();
  particles[i].update();
  particles[i].display()
}
}







function mousePressed() {
  if (mouseX <= canvassize && mouseY <= canvassize) {
    particles[0].pos.set(mouseX, mouseY);
    particles[0].vel.set(0, 0);
  }
}

function mouseDragged() {
  if (mouseX <= canvassize && mouseY <= canvassize) {
    particles[0].vel.set((mouseX - particles[0].pos.x) * 0.3, (mouseY - particles[0].pos.y) * 0.3);
  }
}


