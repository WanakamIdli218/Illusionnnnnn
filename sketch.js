function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(0, 20);
  translate(width / 2, height / 2);
  
  //just to keep the design in the centre 
  
  
  noStroke();

  
  for (let i = 0; i < 20; i++)
  
    //just a loop that loops for 19 times
    
  {
    let angle = frameCount * 0.01 * (i + 10);
    
    //creats the speed and pattern
    
    //frameCount goes up by 1 every frame.
    
    let r = 50 + i * 15;
    
    //Circle i=0 is at radius 50. Each next circle is 15 pixels farther out, so they spread like concentric rings.
    
    
    fill(150, 100, 200, 200);
    //just  basic purple colour code
    
    
    ellipse(cos(angle)*r, sin(angle)*r, 15, 15);
    
    //r = distance from the center (radius).

    //angle = current rotation angle.
    
    //sin(angle) = y-coordinate on the circle.
    
    //cos(angle) = x-coordinate on the circle.
  }
}
