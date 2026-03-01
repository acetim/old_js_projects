let slider
let flag = false;
const is3d = true;
let walls = [];
let c;
let keys ={}
function setup() {
  noCursor()
  createCanvas(displayWidth, displayHeight);
  slider = createSlider(0,100000,40000)
    background(200);
  angleMode(DEGREES);
  c = new Camera(300,300,is3d,135)
  
  walls.push(new wall(800,200,300,200))
  walls.push(new wall(800,300,300,300))
  walls.push(new wall(300,50,300,200)) 
  walls.push(new wall(600,500,500,660))
  walls.push(new wall(600,500,500,460))
  walls.push(new wall(100,500,500,660))
  walls.push(new wall(20,20,20,100))
  walls.push(new wall(20,20,100,20))
  walls.push(new wall(100,20,100,100))
  walls.push(new wall(20,100,100,100))
}
function mouseMoved(){
  rs= c.rays;
  for(let r of rs){
    r.tiltRay((mouseX-pmouseX)*0.2)
  }
}



function movement(){
    if(keyIsDown(87)){
    keys['w'] = true;
  }
   if(keyIsDown(65)){
    keys['a'] = true;
  }
     if(keyIsDown(83)){
    keys['s'] = true;
  }
     if(keyIsDown(68)){
    keys['d'] = true;
  }
  
  

    
  if (keys["w"]) c.moveUp();
  if (keys["s"]) c.moveDown();
  if (keys["a"]) c.moveLeft();
  if (keys["d"]) c.moveRight();

  
  if(!keyIsPressed){
    keys = {};
  }
}
function keyPressed(){
  keys[key] = true;
}
function keyReleased(){
  delete keys[key];
}
function draw() {
  if (flag){
  constrain(mouseX, 0, width)
  
  if (is3d){
  
  background("#F5F0CD")//#F5F0CD

  fill("#819A91")
  rect(0,height/2,width,height/2)
  }
  else{
    background(255)
  }
  movement()
  if(!is3d){
   for(let w of walls){
     w.show();
  }
  }
  c.render(walls);
  }
  else{
    background(0)
    text("dekel...",width/2,height/2)
  }
  
}


