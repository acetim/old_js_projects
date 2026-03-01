class Particle {
  constructor(x, y, vx, vy, ax, ay) {
    this.pos = createVector(x, y);
    this.vel = createVector(vx, vy);
    this.acc = createVector(ax, ay);
  }

  update() {
    
    this.vel.add(this.acc);
    this.pos.add(this.vel);
  }
   applyForce(force) {
     
    let f = force.copy();
    
    this.acc.add(f);
     
  }

  edges() {
    if (this.pos.x + r >= canvassize) {
      this.pos.x = canvassize - r;
      this.vel.x *= -damp;
      this.vel.y *= damp;
    }
    if (this.pos.y + r >= canvassize) {
      this.pos.y = canvassize - r;
      this.vel.y *= -damp;
      this.vel.x *= damp;
    }
    if (this.pos.x - r <= 0) {
      this.pos.x = r;
      this.vel.x *= -damp;
      this.vel.y *= damp;
    }
    if (this.pos.y - r <= 0) {
      this.pos.y = r;
      this.vel.y *= -damp;
      this.vel.x *= damp;
    }
  }

  display() {
    fill(41, 44, 52);
    stroke(255);
    strokeWeight(r / 5);
    circle(this.pos.x, this.pos.y, r);
  }
}