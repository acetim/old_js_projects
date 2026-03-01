class Ray {
  
  
  constructor(x,y,angle){
    this.angle = angle
    this.pos = createVector(x,y);
    this.dir = createVector(cos(this.angle),sin(this.angle))
  }
  tiltRay(angle1){
    this.angle +=angle1
    this.dir=createVector(cos(this.angle),sin(this.angle))
  }
  show(){
    stroke(0);
    line(this.pos.x,this.pos.y, this.dir.x*20+this.pos.x, this.dir.y*20+this.pos.y)
  }
  cast(wall){
    
    const x1= wall.a.x
    const y1 =wall.a.y
    const x2= wall.b.x
    const y2 =wall.b.y
    const x3=this.pos.x
    const y3=this.pos.y
    const x4=this.pos.x+this.dir.x
    const y4=this.pos.y+this.dir.y
    const dev = (x1-x2)*(y3-y4)-(y1-y2)*(x3-x4)
   
    if (dev == 0){
      return -1
    }
    
    const t=((x1-x3)*(y3-y4)-(y1-y3)*(x3-x4))/dev;
    const u = -1*(((x1-x2)*(y1-y3)-(y1-y2)*(x1-x3))/dev);
    
    if(u>0&&t<1&&t>0){
    return [x1+t*(x2-x1),y1+t*(y2-y1)];
    }
    return -1;
  }
  
  getangle(){
    return this.angle
  }
}