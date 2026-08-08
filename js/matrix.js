const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

// Set canvas sizing to fill screen
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Katakana, Latin characters, and numbers
const matrixChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ団地トツモマヤキミムメモヨラリルレ1234567890#$@%&*".split("");

const fontSize = 16;
let columns = canvas.width / fontSize;

// Tracks the vertical Y position of each falling column
const rainDrops = [];
for (let x = 0; x < columns; x++) {
    // Randomize initial starting positions so they don't fall in a perfect line
    rainDrops[x] = Math.random() * -100; 
}

function draw() {
    // Draws a highly transparent black rectangle over the screen to leave trails behind characters
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'rgba(0, 255, 0, 0.28)'; // Neon green Matrix text
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < rainDrops.length; i++) {
        // Grab a random character
        const text = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        
        // x coordinate = column index multiplied by font size
        // y coordinate = value tracked inside rainDrops array
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        // Reset column back to the top randomly once it leaves the screen
        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            rainDrops[i] = 0;
        }

        // Move the drop downward
        rainDrops[i]++;
    }
}

// Recalculate columns if user resizes window manually
window.addEventListener('resize', () => {
    columns = canvas.width / fontSize;
    while(rainDrops.length < columns) {
        rainDrops.push(Math.random() * -100);
    }
});

// Run animation loop roughly 30 frames per second
setInterval(draw, 45);
