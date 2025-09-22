
localStorage.setItem('onyxAuth', '1234-1234-1234-1234');

 function validateKey() {
            const key = document.getElementById('authKey').value;
            // Hardcoded valid key (replace with your own)
            const validKey = "1234-1234-1234-1234"; 
            
            if (key === validKey) {
                // Pass key via URL parameter
                window.location.href = `launcher.html?key=${key}`;
            } else {
                document.getElementById('error').textContent = "INVALID KEY";
            }
        }





// --- Key variable (set this from your input field) ---
let key = "";

// Call this function and pass the user's input value
function setKey(userInput) {
    key = userInput;
}

// --- Cloak function for stealth launching ---
function cloakThatShit(url) {
    const win = window.open('about:blank', '_blank');
    win.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { margin: 0; overflow: hidden; }
                iframe { 
                    border: none; 
                    width: 100vw; 
                    height: 100vh; 
                }
            </style>
        </head>
        <body>
            <iframe src="${url}"></iframe>
        </body>
        </html>
    `);
    win.document.close();
}

// --- Auth key check ---
// Call this on page load or when you want to verify the key
function checkAuthKey() {
    const storedKey = localStorage.getItem('onyxAuth');
    // If key is not set, or doesn't match, or is expired, kick to authkey.html
    if (!storedKey || key !== storedKey) {
        window.location.replace('authkey.html');
    }
}

// --- Floating dots background ---
function startFloatingDots(canvasId = 'bg-dots', numDots = 20) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const dots = [];
    for (let i = 0; i < numDots; i++) {
        dots.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            r: Math.random() * 2 + 1,
            dx: (Math.random() - 0.5) * 0.3,
            dy: (Math.random() - 0.5) * 0.3,
            alpha: Math.random() * 0.5 + 0.3
        });
    }
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let dot of dots) {
            dot.x += dot.dx;
            dot.y += dot.dy;
            if (dot.x < 0 || dot.x > canvas.width) dot.dx *= -1;
            if (dot.y < 0 || dot.y > canvas.height) dot.dy *= -1;
            ctx.beginPath();
            ctx.arc(dot.x, dot.y, dot.r, 0, 2 * Math.PI);
            ctx.fillStyle = `rgba(255,255,255,${dot.alpha})`;
            ctx.shadowColor = "#fff";
            ctx.shadowBlur = 6;
            ctx.fill();
        }
        requestAnimationFrame(animate);
    }
    animate();
}

// --- Export functions for HTML use ---
window.setKey = setKey;
window.cloakThatShit = cloakThatShit;
window.checkAuthKey = checkAuthKey;
window.startFloatingDots = startFloatingDots;
