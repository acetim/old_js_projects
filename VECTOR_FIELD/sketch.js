let drawnoise = false
let dy=0
let dx =0
let angles =[]
let p = false

function setup() {
  createCanvas(900,900);
  angleMode(DEGREES)
  rows = displayWidth/20
  cols = displayHeight/20
   let yoff=0
    for (var i = 0; i < rows; i++) {
    angles[i] = [];
    for (var j = 0; j < cols; j++) {
      angles[i][j] = 0; 
    }
  }
  let button = createButton('pause');
   button.mousePressed(pause);
  let button1 = createButton('show noise');
   button1.mousePressed(shownoise);
}
function pause(){
  p=p?false:true
}
function shownoise(){
  drawnoise=drawnoise?false:true
}
let v;
function draw() {
  
  if(!p){
  dy -= 0.01;
  dx-=0.01;
  
 let yoff = dy;
   for (let i = 0; i < rows; i++) {
    var xoff = dx;
    for (let j = 0; j < cols; j++) {
      angles[i][j] = noise(xoff, yoff)*360;
      xoff += 0.1;
    }
    yoff += 0.1;
}
  }
   background("#FFE3BB")
   noStroke();
  if(drawnoise){
 for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      fill(angles[i][j])
       rect(i*20,j*20,20 ,20);
      
    }
 }
  }
  stroke("#FF4F0F")
   for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
     
      
      v=createVector(cos(angles[i][j]),sin(angles[i][j]))
      v.mult(30)
      line(i*20+10,j*20+10,i*20+10+v.x,j*20+10+v.y)
      
      
    }
 }
  
}