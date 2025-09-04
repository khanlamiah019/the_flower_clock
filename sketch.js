
/* The flower clock by Lamiah Khan 

This code creates an animated "Flower Clock" using p5.js that displays the current time through three blooming flowers. The animation 
updates in real-time to show how much of each time period has elapsed through the blooming effect!

How it charts time: I read in a book that flowers have circadian rhythms, which means that certain flowers only bloom at certain times 
in a day. So I made three flowers, once for the hour (which will bloom one "tick" every hour for 24 hours, and then become a bud), one 
for minutes (which will bloom every minute for 60 minutes, and then become a bud), and then one for seconds which will (bloom every 
second).

Use of AI: I used CLAUDE AI to actually draw the flowers, and incorporate the ticking speed. I put comments on the code to explain 
what each section does. 

How I modified it: I changed the colors, experimented with the blooming shape (because initially the blooming animation was smaller). I 
also editted the ticking speed more, and added an additionally clock & percentages of bloom to see if the clock was actually working. To
make things more exicitng, I also added in dynamic leaves for every quarter for each time frame. 
*/

let lastMinute = -1; // This helps track minute changes for console logging

function setup() {
  createCanvas(800, 600);
  colorMode(HSB, 360, 100, 100, 100);
}

function draw() {
  background(220, 20, 15); 
  
  // Get current time
  let h = hour();
  let m = minute();
  let s = second();
  
  // Log minute changes to console
  if (m !== lastMinute) {
    console.log("Minute:", m);
    lastMinute = m;
  }
  
  // Calculate bloom amounts (0 = bud, 1 = fully bloomed)
  let secondBloom = map(s, 0, 59, 0, 1);
  let minuteBloom = map(m, 0, 59, 0, 1);
  let hourBloom = map(h, 0, 23, 0, 1);
  
  // Draw time display
  drawTimeDisplay(h, m, s);
  
  // Drawing flowers with dynamic leaves! 
  push();
  translate(200, 300); // Hours flower position
  drawLavenderFlower(hourBloom, "HOURS", 80, h);
  pop();
  
  push();
  translate(400, 300); // Minutes flower position
  drawBlueFlower(minuteBloom, "MINUTES", 70, m);
  pop();
  
  push();
  translate(600, 300); // Seconds flower position
  drawPinkFlower(secondBloom, "SECONDS", 60, s);
  pop();
}

// Add in leaves based on time quarters
function drawDynamicLeaves(timeValue, maxTime, quarterInterval) {
  let numLeaves = floor(timeValue / quarterInterval) + 2; // there should still be 2 original leaves
  
  for (let i = 0; i < numLeaves; i++) {
    let leafY = 80 + i * 15; // Space leaves vertically
    let leafSide = (i % 2 === 0) ? -1 : 1; // Alternate sides
    let leafX = leafSide * (10 + i * 3); // Vary horizontal position
    let leafRotation = leafSide * (0.2 + i * 0.1);
    
    fill(120, 70, 60);
    noStroke();
    push();
    translate(leafX, leafY);
    rotate(leafRotation);
    
    // Vary leaf sizes
    let leafWidth = 20 + i * 2;
    let leafHeight = 12 + i * 1;
    ellipse(0, 0, leafWidth, leafHeight);
    pop();
  }
}

function drawLavenderFlower(bloomAmount, label, size, hourValue) {
  push();
  
  // Stem
  stroke(120, 60, 40);
  strokeWeight(8);
  line(0, 20, 0, 150);
  
  // Dynamic leaves - new leaf every 6 hours (24/4)
  drawDynamicLeaves(hourValue, 24, 6);
  
  // Flower center - smaller when in bud stage
  fill(45, 90, 80);
  noStroke();
  let centerSize = 6 + bloomAmount * 15; // Much smaller starting size
  ellipse(0, 0, centerSize, centerSize);
  
  // Petals - bloom based on time
  let petalCount = 8;
  let baseRadius = size * 0.3;
  let bloomRadius = size * (0.3 + bloomAmount * 0.4);
  let petalWidth = 20 + bloomAmount * 15;
  let petalHeight = 40 + bloomAmount * 30;
  
  for (let i = 0; i < petalCount; i++) {
    let angle = map(i, 0, petalCount, 0, TWO_PI);
    
    push();
    rotate(angle);
    
    // Petal position - starts close to center, moves out as it blooms
    let petalDistance = baseRadius + (bloomRadius - baseRadius) * bloomAmount;
    translate(0, -petalDistance);
    
    // Petal shape - starts small and closed, opens up
    let currentWidth = petalWidth * (0.3 + 0.7 * bloomAmount);
    let currentHeight = petalHeight * (0.4 + 0.6 * bloomAmount);
    
    // Hours flower: Lavender
    fill(280, 40, 85); 
    noStroke();
    ellipse(0, 0, currentWidth, currentHeight);
    
    stroke(280, 80, 50); 
    strokeWeight(2);
    noFill();
    ellipse(0, 0, currentWidth, currentHeight);
    
    fill(280, 25, 95);
    noStroke();
    ellipse(0, currentHeight * 0.1, currentWidth * 0.6, currentHeight * 0.7);
    
    pop();
  }
  
  // Bud overlay when not bloomed
  if (bloomAmount < 0.3) {
    fill(120, 40, 50, (1 - bloomAmount * 3) * 80);
    noStroke();
    ellipse(0, -10, 25, 45);
    
    // Bud tip
    fill(120, 60, 30, (1 - bloomAmount * 3) * 90);
    ellipse(0, -25, 15, 20);
  }
  
  fill(0, 0, 100);
  textAlign(CENTER);
  textSize(12);
  text(label, 0, 200);
  
  // Bloom percentage
  textSize(10);
  text(int(bloomAmount * 100) + "%", 0, 215);
  
  // Leaf count indicator
  textSize(8);
  text("Leaves: " + (floor(hourValue / 6) + 2), 0, 225);
  
  pop();
}

function drawPinkFlower(bloomAmount, label, size, secondValue) {
  push();
  
  // Stem
  stroke(120, 60, 40);
  strokeWeight(8);
  line(0, 20, 0, 150);
  
  // Dynamic leaves - new leaf every 15 seconds (quarters of 60)
  drawDynamicLeaves(secondValue, 60, 15);
  
  // Flower center - smaller when in bud stage
  fill(45, 90, 80);
  noStroke();
  let centerSize = 6 + bloomAmount * 15; // Much smaller starting size
  ellipse(0, 0, centerSize, centerSize);
  
  // Petals - bloom based on time
  let petalCount = 8;
  let baseRadius = size * 0.3;
  let bloomRadius = size * (0.3 + bloomAmount * 0.4);
  let petalWidth = 20 + bloomAmount * 15;
  let petalHeight = 40 + bloomAmount * 30;
  
  for (let i = 0; i < petalCount; i++) {
    let angle = map(i, 0, petalCount, 0, TWO_PI);
    
    push();
    rotate(angle);
    
    // Petal position - starts close to center, moves out as it blooms
    let petalDistance = baseRadius + (bloomRadius - baseRadius) * bloomAmount;
    translate(0, -petalDistance);
    
    // Petal shape - starts small and closed, opens up
    let currentWidth = petalWidth * (0.3 + 0.7 * bloomAmount);
    let currentHeight = petalHeight * (0.4 + 0.6 * bloomAmount);
    
    // Seconds flower: pink
    fill(330, 40, 90); 
    noStroke();
    ellipse(0, 0, currentWidth, currentHeight);
    
    stroke(0, 80, 60); 
    strokeWeight(2);
    noFill();
    ellipse(0, 0, currentWidth, currentHeight);
    
    fill(330, 20, 98); 
    noStroke();
    ellipse(0, currentHeight * 0.1, currentWidth * 0.6, currentHeight * 0.7);
    
    pop();
  }
  
  // Bud overlay when not bloomed
  if (bloomAmount < 0.3) {
    fill(120, 40, 50, (1 - bloomAmount * 3) * 80);
    noStroke();
    ellipse(0, -10, 25, 45);
    
    // Bud tip
    fill(120, 60, 30, (1 - bloomAmount * 3) * 90);
    ellipse(0, -25, 15, 20);
  }
  
  // Label
  fill(0, 0, 100);
  textAlign(CENTER);
  textSize(12);
  text(label, 0, 200);
  
  // Bloom percentage
  textSize(10);
  text(int(bloomAmount * 100) + "%", 0, 215);
  
  // Leaf count indicator
  textSize(8);
  text("Leaves: " + (floor(secondValue / 15) + 2), 0, 225);
  
  pop();
}

function drawBlueFlower(bloomAmount, label, size, minuteValue) {
  push();
  
  // Stem
  stroke(120, 60, 40);
  strokeWeight(8);
  line(0, 20, 0, 150);
  
  // Dynamic leaves - new leaf every 15 minutes (quarters of 60)
  drawDynamicLeaves(minuteValue, 60, 15);
  
  // Flower center - smaller when in bud stage
  fill(45, 90, 80);
  noStroke();
  let centerSize = 6 + bloomAmount * 15; // Much smaller starting size
  ellipse(0, 0, centerSize, centerSize);
  
  // Petals - bloom based on time
  let petalCount = 8;
  let baseRadius = size * 0.3;
  let bloomRadius = size * (0.3 + bloomAmount * 0.4);
  let petalWidth = 20 + bloomAmount * 15;
  let petalHeight = 40 + bloomAmount * 30;
  
  for (let i = 0; i < petalCount; i++) {
    let angle = map(i, 0, petalCount, 0, TWO_PI);
    
    push();
    rotate(angle);
    
    // Petal position - starts close to center, moves out as it blooms
    let petalDistance = baseRadius + (bloomRadius - baseRadius) * bloomAmount;
    translate(0, -petalDistance);
    
    // Petal shape - starts small and closed, opens up
    let currentWidth = petalWidth * (0.3 + 0.7 * bloomAmount);
    let currentHeight = petalHeight * (0.4 + 0.6 * bloomAmount);
    
    // Minutes flower: Blue
    fill(220, 50, 85); 
    noStroke();
    ellipse(0, 0, currentWidth, currentHeight);
    
    stroke(220, 80, 40);
    strokeWeight(2);
    noFill();
    ellipse(0, 0, currentWidth, currentHeight);
    
    fill(220, 30, 95); 
    noStroke();
    ellipse(0, currentHeight * 0.1, currentWidth * 0.6, currentHeight * 0.7);
    
    pop();
  }
  
  // Bud overlay when not bloomed
  if (bloomAmount < 0.3) {
    fill(120, 40, 50, (1 - bloomAmount * 3) * 80);
    noStroke();
    ellipse(0, -10, 25, 45);
    
    // Bud tip
    fill(120, 60, 30, (1 - bloomAmount * 3) * 90);
    ellipse(0, -25, 15, 20);
  }
  
  fill(0, 0, 100);
  textAlign(CENTER);
  textSize(12);
  text(label, 0, 200);
  
  // Bloom percentages for checking
  textSize(10);
  text(int(bloomAmount * 100) + "%", 0, 215);
  
  // Leaf count indicator
  textSize(8);
  text("Leaves: " + (floor(minuteValue / 15) + 2), 0, 225);
  
  pop();
}

function drawTimeDisplay(h, m, s) {
  // Digital time display for debugging purposes! 
  fill(0, 0, 100);
  textAlign(CENTER);
  textSize(24);
  text(nf(h, 2) + ":" + nf(m, 2) + ":" + nf(s, 2), width/2, 50);
  
  textSize(32);
  fill(280, 60, 90);
  text("The Flower Clock", width/2, 100);
  
  textSize(14);
  fill(0, 0, 80);
  text("The flowers will bloom based on time :)", width/2, 130);
}
