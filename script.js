const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const text = document.getElementById("text");
const container = document.getElementById("container");
const celebration = document.getElementById("celebration");
const heartsContainer = document.getElementById("hearts");

const messages = [
    "Are you sure?",
    "Please think again...",
    "Don't do this to me!",
    "I'll be so sad...",
    "Pretty please?",
    "I'm begging you!",
    "You're breaking my heart!",
    "Just say yes already!"
];

let count = 0;
let yesBtnScale = 1;

// Create floating hearts in background
function createFloatingHeart() {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>`;
    
    const size = Math.random() * 20 + 15;
    const left = Math.random() * 100;
    const duration = Math.random() * 5 + 8;
    const delay = Math.random() * 3;
    
    heart.style.left = left + "%";
    heart.style.width = size + "px";
    heart.style.height = size + "px";
    heart.style.animationDuration = duration + "s";
    heart.style.animationDelay = delay + "s";
    
    heartsContainer.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, (duration + delay) * 1000);
}

// Start floating hearts
setInterval(createFloatingHeart, 800);
for (let i = 0; i < 8; i++) {
    setTimeout(createFloatingHeart, i * 200);
}

// YES button click
yesBtn.onclick = () => {
    celebration.classList.add("active");
    createConfetti();
};

// NO button click
noBtn.onclick = () => {
    // Move the No button to random position
    const containerRect = container.querySelector(".buttons").getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    const maxX = containerRect.width - btnRect.width - 10;
    const maxY = containerRect.height - btnRect.height;
    
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
    
    // Update message
    text.textContent = messages[count % messages.length];
    count++;
    
    // Make Yes button bigger
    yesBtnScale += 0.08;
    yesBtn.style.transform = `scale(${yesBtnScale})`;
    
    // Make No button smaller
    const noScale = Math.max(0.6, 1 - count * 0.05);
    noBtn.style.transform = `scale(${noScale})`;
};

// Create confetti hearts for celebration
function createConfetti() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement("div");
            confetti.className = "confetti-heart";
            confetti.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>`;
            
            const size = Math.random() * 25 + 15;
            const left = Math.random() * 100;
            const duration = Math.random() * 2 + 3;
            
            confetti.style.left = left + "%";
            confetti.style.width = size + "px";
            confetti.style.height = size + "px";
            confetti.style.animationDuration = duration + "s";
            
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), duration * 1000);
        }, i * 100);
    }
}
