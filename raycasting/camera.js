class Camera{
  constructor(x,y,is3D,fov){
    
    this.pos =createVector(x,y);
    this.rays = []
    this.is3D = is3D
    let count =0;
    this.dists = [];
    this.fov = fov;
    
    for(let i =0;i<width;i++){
      let r = new Ray(this.pos.x,this.pos.y,count)
      this.rays.push(r);
      count+=this.fov/width;
    }
   flag = true;
  }
  setfov(x){
    this.fov =x; 
  }
  
  moveUp(){
    let angle = this.rays[this.rays.length/2].getangle();
    let v = createVector(cos(angle),sin(angle))
    v.mult(10);
    this.pos.add(v);
    for(let r of this.rays){
      r.pos.add(v);
    }
  }
  moveDown(){
    let angle = this.rays[this.rays.length/2].getangle();
    let v = createVector(cos(angle),sin(angle))
    v.mult(10);
    v.mult(-1)
    this.pos.add(v);
    for(let r of this.rays){
      r.pos.add(v);
    }
  }
  moveLeft(){
     let angle = this.rays[this.rays.length/2].getangle()-90;
    let v = createVector(cos(angle),sin(angle))
    v.mult(10);
    this.pos.add(v);
    for(let r of this.rays){
      r.pos.add(v);
    }
  }
  moveRight(){
     let angle = 90+this.rays[this.rays.length/2].getangle();
    let v = createVector(cos(angle),sin(angle))
    v.mult(10);
    this.pos.add(v);
    for(let r of this.rays){
      r.pos.add(v);
    }
  }
  castAllRays(walls){
    let p ;
    let closestD;
    let closestP;
    let d ;
    this.dists = [];
    for(let r of this.rays){
      closestD = Infinity;
      closestP = null
      for (let w of walls){
        p=r.cast(w);
        
        if(p!=-1){
          
          d = dist(p[0],p[1],this.pos.x,this.pos.y)
          
          if (d<closestD){
            closestD = d;
            closestP = p;
           
          }
        }
      }
      if(closestP!=null){
        if(!this.is3D){
          line(closestP[0],closestP[1],this.pos.x,this.pos.y)
        }
        else{
          this.dists.push(1/dist(closestP[0],closestP[1],this.pos.x,this.pos.y))
        }
      }
      else{
        if(!this.is3D){
          line(this.pos.x,this.pos.y,this.pos.x+r.dir.x*1000,this.pos.y+r.dir.y*1000)
          }
        else{
          this.dists.push(0);
        }
      }
    }
    
      
  }
  render(walls){
    let x;
    this.castAllRays(walls)
    if(this.is3D){
      let count = 0;
      for(let d of this.dists){
        noStroke();
        
        fill(d*30000)
        x = d*slider.value();
        
        rect(count,height/2,1,x)
        rect(count,height/2,1,-x)
        count++;
      }
    }
  }
  

}