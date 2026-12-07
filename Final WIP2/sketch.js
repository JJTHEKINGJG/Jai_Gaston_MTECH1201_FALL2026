
/*
Name: Jai G
Title: Jai's St. Lucia Road Trip
Theme: Driving through St. Lucia

ISLAND:
SPACE = Start or stop traffic
ENTER = Go to the house

HOUSE:
Move mouse = Drive
Click = Change car color
Drive to the bottom = Enter traffic game

TRAFFIC GAME:
Move mouse up and down = Dodge cars
Click = Change player car color
R = Restart
M = Return to St. Lucia
*/


// VARIABLES

let islandPhoto;
let scene = "island";

let islandCars = [];
let driving = true;
let roadLineX = 0;

// House car color
let r = 255;
let g = 0;
let b = 0;

let houseCarX = 675;
let houseCarY = 700;

// Sun and sunset
let sunX = 100;
let sunSpeed = 1;

// Player car
let playerY = 450;
let playerR = 30;
let playerG = 100;
let playerB = 255;

// Enemy car ARRAYS
let enemyX = [900, 1200, 1500];
let enemyY = [320, 450, 580];

let enemyType = ["taxi", "van", "pickup"];

let enemySpeed = 3.5;
let score = 0;

// Traffic road lines
let trafficLineX = 0;


// SETUP

async function setup() {
  let canvas = createCanvas(800, 900);

  canvas.elt.setAttribute("tabindex", "0");
  canvas.elt.style.outline = "none";

  // Load St. Lucia photograph
  islandPhoto = await loadImage("assets/st lucia.jpg");

  // Island cars ARRAY
  islandCars = [
    {
      x: -120, y: 690, speed: 2.5,
      red: 240, green: 55, blue: 55,
      size: 0.85, type: "sports"
    },
    {
      x: 180, y: 750, speed: 3.2,
      red: 255, green: 205, blue: 35,
      size: 0.95, type: "taxi"
    },
    {
      x: 470, y: 690, speed: 2,
      red: 40, green: 150, blue: 255,
      size: 0.8, type: "van"
    },
    {
      x: 720, y: 815, speed: 3.5,
      red: 50, green: 210, blue: 100,
      size: 1, type: "pickup"
    }
  ];
}


// MAIN DRAW

function draw() {

  if (scene == "island") {
    drawIsland();

  } else if (scene == "house") {
    drawHouse();

  } else if (scene == "traffic") {
    drawTraffic();

  } else if (scene == "gameover") {
    drawGameOver();
  }
}


// SCENE 1: ST. LUCIA

function drawIsland() {

  background(100, 200, 245);

  // Real St. Lucia photograph
  if (islandPhoto) {
   image(islandPhoto, -100, -50, 1000, 750);
  }

  // Slight dark layer for visibility
  noStroke();
  fill(0, 0, 0, 45);
  rect(0, 0, 800, 650);

  // Island road
  fill(55);
  rect(0, 650, 800, 250);

  // Road edges
  fill(255);
  rect(0, 650, 800, 5);
  rect(0, 895, 800, 5);

  // Road markings
  stroke(255);
  strokeWeight(5);

  for (let x = -120 + roadLineX; x < width; x += 120) {
    line(x, 770, x + 60, 770);
  }

  noStroke();

  // Move island cars
  for (let A = 0; A < islandCars.length; A++) {

    let c = islandCars[A];

    if (driving) {
      c.x += c.speed;
    }

    if (c.x > width + 120) {
      c.x = -120;
    }

    drawcar(
      c.x, c.y,
      c.red, c.green, c.blue,
      c.size, c.type
    );
  }

  // Move road markings
  if (driving) {
    roadLineX -= 2;

    if (roadLineX <= -120) {
      roadLineX = 0;
    }
  }

  // Title
  fill(255);
  stroke(0);
  strokeWeight(3);
  rect(20, 20, 500, 205, 15);

  noStroke();
  fill(0);
  textAlign(LEFT);

  textStyle(BOLD);
  textSize(30);
  text("JAI'S ISLAND ROAD TRIP", 40, 65);

  textStyle(NORMAL);
  textSize(18);
  text("Welcome to my island, St. Lucia!", 40, 105);

  textStyle(BOLD);
  text("ISLAND CONTROLS", 40, 145);

  textStyle(NORMAL);
  text("SPACE - Start or stop traffic", 40, 180);
  text("ENTER - Go to the house", 40, 210);

  // St. Lucia sign
  fill(255, 220, 0);
  stroke(0);
  strokeWeight(3);
  rect(565, 25, 210, 75, 10);

  noStroke();
  fill(0);
  textAlign(CENTER);
  textStyle(BOLD);
  textSize(25);
  text("ST. LUCIA", 670, 58);

  textSize(14);
  text("THE CARIBBEAN", 670, 85);

  // Flag
  drawFlag(680, 120);

  // Traffic status
  fill(255, 230, 0);
  textAlign(LEFT);
  textSize(25);

  if (driving) {
    text("Island traffic is moving!", 25, 855);
  } else {
    text("Island traffic is stopped!", 25, 855);
  }

  // Photo credit
  fill(255);
  textSize(11);
  text("Photo: Caribbeandy / Wikimedia Commons - CC BY-SA 4.0",
       15, 885);

  textStyle(NORMAL);
}


// ST. LUCIA FLAG

function drawFlag(x, y) {

  // Flag pole
  stroke(70);
  strokeWeight(4);
  line(x, y, x, y + 75);

  // Blue background
  noStroke();
  fill(0, 80, 190);
  rect(x, y, 95, 55);

  // Yellow triangle
  fill(255, 220, 0);
  triangle(x + 5, y + 50, x + 47, y + 5, x + 90, y + 50);

  // White triangle
  fill(255);
  triangle(x + 20, y + 48, x + 47, y + 12, x + 74, y + 48);

  // Black triangle
  fill(0);
  triangle(x + 29, y + 48, x + 47, y + 22, x + 65, y + 48);
}


// SCENE 2: MY HOUSE

function drawHouse() {

  // Sunset sky
  if (sunX < 200) {
    background(135, 206, 250);
  } else if (sunX < 350) {
    background(255, 200, 120);
  } else if (sunX < 500) {
    background(255, 125, 55);
  } else if (sunX < 600) {
    background(190, 65, 75);
  } else if (sunX < 700) {
    background(75, 40, 100);
  } else {
    background(5, 5, 25);
  }

  // Grass
  if (sunX < 350) {
    fill(80, 170, 80);
  } else if (sunX < 550) {
    fill(75, 115, 60);
  } else {
    fill(25, 40, 35);
  }

  noStroke();
  rect(0, 300, 800, 600);

  // Sun
  if (sunX < 450) {
    fill(255, 204, 0);
  } else {
    fill(255, 100, 40);
  }

  ellipse(sunX, 100, 120, 120);

  sunX += sunSpeed;

  if (sunX >= 740) {
    sunX = 740;
    sunSpeed = -1;
  }

  if (sunX <= 60) {
    sunX = 60;
    sunSpeed = 1;
  }

  // House body
  fill(255, 220, 120);
  rect(250, 450, 300, 250);

  // Roof
  fill(180, 80, 40);
  triangle(200, 450, 600, 450, 400, 270);

  // Chimney
  fill(150, 65, 45);
  rect(465, 325, 45, 100);

  // Door
  fill(100, 55, 30);
  rect(365, 550, 70, 150);

  fill(255, 220, 0);
  ellipse(420, 625, 10, 10);

  // Windows
  fill(120, 200, 255);
  stroke(0);
  strokeWeight(4);

  rect(275, 490, 65, 65);
  line(307, 490, 307, 555);
  line(275, 522, 340, 522);

  rect(460, 490, 65, 65);
  line(492, 490, 492, 555);
  line(460, 522, 525, 522);

  noStroke();

  // Walkway
  fill(150);
  rect(350, 700, 100, 200);

  // Driveway
  fill(110);
  rect(600, 600, 150, 300);
  rect(550, 550, 200, 100);

  // Player car
  houseCarX = constrain(mouseX, 650, 700);
  houseCarY = constrain(mouseY, 640, 880);

  drawcar(houseCarX, houseCarY, r, g, b, 1, "sports");

  // Instructions
  fill(255);
  textAlign(LEFT);

  textStyle(BOLD);
  textSize(30);
  text("MY HOME IN ST. LUCIA", 25, 45);

  textStyle(NORMAL);
  textSize(18);
  text("Take a drive around the island.", 25, 80);
  text("Click to change your car color.", 25, 110);
  text("Drive to the bottom to start the challenge!", 25, 140);

  // Enter traffic game
  if (houseCarY >= 870) {
    scene = "traffic";
    resetTraffic();
  }
}


// DIFFERENT CAR SHAPES

function drawcar(x, y, red, green, blue, carSize, carType) {

  push();

  translate(x, y);
  scale(carSize);

  // SPORTS CAR
  if (carType == "sports") {

    fill(red, green, blue);
    noStroke();

    rect(-50, -17, 100, 32, 10);

    // Low roof
    quad(-30, -17, -15, -35, 20, -35, 35, -17);

    // Windows
    fill(120, 210, 240);
    quad(-15, -32, -8, -32, -3, -19, -24, -19);
    quad(0, -32, 18, -32, 27, -19, 0, -19);
  }


  // TAXI
  else if (carType == "taxi") {

    fill(255, 205, 0);
    noStroke();

    rect(-50, -20, 100, 40, 5);

    // Taxi roof
    fill(220, 170, 0);
    rect(-23, -37, 50, 20, 5);

    // Windows
    fill(120, 200, 240);
    rect(-19, -33, 19, 13);
    rect(4, -33, 19, 13);

    // Taxi sign
    fill(255);
    rect(-8, -48, 22, 10, 2);

    fill(0);
    textAlign(CENTER);
    textSize(8);
    text("TAXI", 3, -40);
  }


  // PASSENGER VAN
  else if (carType == "van") {

    fill(red, green, blue);
    noStroke();

    rect(-50, -32, 100, 52, 8);

    // Tall roof
    rect(-25, -43, 50, 15, 5);

    // Windows
    fill(130, 210, 240);
    rect(-40, -27, 22, 20, 3);
    rect(-13, -27, 22, 20, 3);
    rect(14, -27, 22, 20, 3);
  }


  // PICKUP TRUCK
  else if (carType == "pickup") {

    fill(red, green, blue);
    noStroke();

    // Main body
    rect(-50, -18, 100, 38, 5);

    // Truck cabin
    rect(0, -38, 38, 25, 5);

    // Window
    fill(120, 210, 240);
    rect(8, -34, 23, 15, 3);

    // Pickup bed
    fill(180);
    rect(-45, -32, 40, 12, 3);
  }


  // Wheels for all cars
  fill(0);
  ellipse(-30, 20, 25, 25);
  ellipse(30, 20, 25, 25);

  // Wheel centers
  fill(200);
  ellipse(-30, 20, 12, 12);
  ellipse(30, 20, 12, 12);

  // Headlights
  fill(255, 245, 150);
  rect(43, -12, 8, 10, 3);
  rect(43, 4, 8, 10, 3);

  // Back lights
  fill(255, 40, 40);
  rect(-50, -12, 6, 10, 2);
  rect(-50, 4, 6, 10, 2);

  pop();
}


// SCENE 3: ISLAND TRAFFIC GAME

function drawTraffic() {

  // Caribbean sky
  background(100, 200, 245);

  // Island hills
  noStroke();
  fill(40, 145, 75);
  ellipse(100, 150, 400, 200);
  ellipse(650, 150, 450, 200);

  // The Pitons
  fill(30, 110, 60);
  triangle(200, 250, 340, 40, 470, 250);
  triangle(370, 250, 520, 65, 660, 250);

  // Ocean
  fill(30, 160, 200);
  rect(0, 190, 800, 60);

  // Grass
  fill(60, 160, 75);
  rect(0, 650, 800, 250);

  // Road
  fill(55);
  rect(0, 250, 800, 400);

  // Road edges
  fill(255);
  rect(0, 250, 800, 5);
  rect(0, 645, 800, 5);

  // Evenly spaced road markings
  stroke(255);
  strokeWeight(5);

  trafficLineX -= enemySpeed;

  if (trafficLineX <= -100) {
    trafficLineX = 0;
  }

  for (let x = trafficLineX; x < width; x += 100) {
    line(x, 380, x + 50, 380);
    line(x, 515, x + 50, 515);
  }

  noStroke();

  // Player follows mouse
  playerY = constrain(mouseY, 290, 610);

  drawcar(130, playerY, playerR, playerG, playerB, 1, "sports");

  // Move enemy cars using ARRAYS
  for (let A = 0; A < enemyX.length; A++) {

    enemyX[A] -= enemySpeed;

    // Draw different enemy cars
    if (enemyType[A] == "taxi") {
      drawcar(enemyX[A], enemyY[A], 255, 205, 0, 1, "taxi");
    }

    else if (enemyType[A] == "van") {
      drawcar(enemyX[A], enemyY[A], 40, 150, 255, 1, "van");
    }

    else if (enemyType[A] == "pickup") {
      drawcar(enemyX[A], enemyY[A], 40, 190, 80, 1, "pickup");
    }

    // Check for crash
    if (
      abs(130 - enemyX[A]) < 85 &&
      abs(playerY - enemyY[A]) < 35
    ) {
      scene = "gameover";
      return;
    }

    // Send cars back to the right
    if (enemyX[A] < -100) {

      enemyX[A] = width + random(200, 450);

      enemyY[A] = random([320, 450, 580]);

      score++;

      // Increase speed every 5 points
      // Maximum speed is 6
      enemySpeed = min(3.5 + floor(score / 5) * 0.35, 6);
    }
  }

  // Game title
  fill(255, 220, 0);
  textAlign(CENTER);
  textStyle(BOLD);
  textSize(24);
  text("JAI'S ST. LUCIA TRAFFIC CHALLENGE", 400, 215);

  // Score
  fill(255);
  textAlign(LEFT);
  textSize(25);
  text("Score: " + score, 20, 40);

  // Instructions
  textStyle(NORMAL);
  textSize(18);
  text("Drive through island traffic and avoid the cars!", 20, 90);
  text("R = Restart   M = Return to St. Lucia", 20, 125);

  textSize(16);
  text("Traffic Speed: " + enemySpeed.toFixed(1), 20, 165);
}


// GAME OVER

function drawGameOver() {

  background(30);

  textAlign(CENTER);

  fill(255, 220, 0);
  textStyle(BOLD);
  textSize(45);
  text("JAI'S ROAD TRIP", width / 2, 280);

  fill(255, 50, 50);
  textSize(50);
  text("GAME OVER", width / 2, 350);

  fill(255);
  textSize(28);
  text("Your Score: " + score, width / 2, 420);

  textStyle(NORMAL);
  textSize(22);
  text("Press R to try again", width / 2, 480);
  text("Press M to return to St. Lucia", width / 2, 520);

  textAlign(LEFT);
}


// KEYBOARD CONTROLS

function keyPressed() {

  let pressed = key.toLowerCase();

  // SPACE starts or stops island traffic
  if (scene == "island" && keyCode == 32) {
    driving = !driving;
  }

  // ENTER changes scenes
  if (keyCode == ENTER || keyCode == 13) {

    if (scene == "island") {
      scene = "house";

    } else if (scene == "house") {
      scene = "traffic";
      resetTraffic();
    }
  }

  // R restarts game
  if (pressed == "r") {

    if (scene == "traffic" || scene == "gameover") {
      resetTraffic();
      scene = "traffic";
    }
  }

  // M returns to St. Lucia
  if (pressed == "m") {

    scene = "island";
    driving = true;

    roadLineX = 0;

    islandCars[0].x = -120;
    islandCars[1].x = 180;
    islandCars[2].x = 470;
    islandCars[3].x = 720;

    sunX = 100;
    sunSpeed = 1;

    houseCarX = 675;
    houseCarY = 700;

    resetTraffic();
  }

  return false;
}


// MOUSE CLICK

function mousePressed() {

  // Change house car color
  if (scene == "house") {

    r = random(255);
    g = random(255);
    b = random(255);
  }

  // Change player car color
  if (scene == "traffic") {

    playerR = random(255);
    playerG = random(255);
    playerB = random(255);
  }
}


// RESET TRAFFIC GAME

function resetTraffic() {

  playerY = 450;

  // Reset enemy arrays
  enemyX = [900, 1200, 1500];
  enemyY = [320, 450, 580];

  enemyType = ["taxi", "van", "pickup"];

  enemySpeed = 3.5;
  score = 0;

  trafficLineX = 0;
}

