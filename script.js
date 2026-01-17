// ========== ROAMING IMAGE WITH GIF EXPLOSION ==========

function initializeRoamingImage() {
    const roamingImage = document.getElementById('roamingImage');
    const explosionGif = document.getElementById('explosionGif');
    
    if (!roamingImage) {
        console.error('ERROR: roamingImage element not found!');
        return;
    }
    
    if (!explosionGif) {
        console.error('ERROR: explosionGif element not found!');
        return;
    }
    
    console.log('Initializing roaming image...');
    
    // Set initial random position
    repositionImage(roamingImage);
    
    // Handle image errors
    roamingImage.addEventListener('error', function() {
        console.log('Punpun image not found');
        this.style.display = 'none';
    });
    
    explosionGif.addEventListener('error', function() {
        console.log('Explosion GIF not found');
    });
    
    // Click to show explosion
    roamingImage.addEventListener('click', function(e) {
        console.log('PUNPUN CLICKED!');
        showExplosion(roamingImage, explosionGif);
    });
    
    console.log('Image ready at:', roamingImage.style.left, roamingImage.style.top);
}

function repositionImage(roamingImage) {
    const container = document.querySelector('#page2 .container');
    const containerRect = container.getBoundingClientRect();
    
    const maxX = containerRect.width - 150;
    const maxY = containerRect.height - 150;
    
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    
    roamingImage.style.left = newX + 'px';
    roamingImage.style.top = newY + 'px';
}

function showExplosion(roamingImage, explosionGif) {
    console.log('Explosion starting...');
    
    // Get current position
    const rect = roamingImage.getBoundingClientRect();
    const container = document.querySelector('#page2 .container');
    const containerRect = container.getBoundingClientRect();
    
    // Position explosion GIF at image location
    explosionGif.style.left = (rect.left - containerRect.left - 25) + 'px';
    explosionGif.style.top = (rect.top - containerRect.top - 25) + 'px';
    
    // Hide image and show explosion
    roamingImage.classList.add('hidden');
    explosionGif.classList.add('show');
    
    console.log('Explosion playing...');
    
    // After explosion animation
    setTimeout(() => {
        explosionGif.classList.remove('show');
        roamingImage.classList.remove('hidden');
        repositionImage(roamingImage);
        console.log('Explosion done, image moved!');
    }, 1000);
}// Page transition
const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const nextButton = document.getElementById('nextButton');

nextButton.addEventListener('click', () => {
    page1.classList.add('hidden');
    page2.classList.remove('hidden');
    createHeartsPage2();
    initializeRoamingImage();
});

// Create building blocks
function createBlocks() {
    const blocksContainer = document.getElementById('blocksContainer');
    const blockCount = 30;
    
    for (let i = 0; i < blockCount; i++) {
        const block = document.createElement('div');
        block.className = 'block';
        
        block.style.left = Math.random() * 100 + '%';
        block.style.bottom = Math.random() * 30 + '%';
        block.style.animationDelay = (Math.random() * 3) + 's';
        
        const hue = Math.random() * 60 + 300;
        block.style.background = `rgba(${Math.random() * 100 + 155}, ${Math.random() * 100 + 55}, ${Math.random() * 100 + 155}, 0.3)`;
        
        blocksContainer.appendChild(block);
    }
}

// Create floating hearts for page 1
function createHearts() {
    const heartsBackground = document.getElementById('heartsBackground');
    const heartCount = 20;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = '❤️';
        
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = (Math.random() * 10) + 's';
        heart.style.animationDuration = (Math.random() * 5 + 8) + 's';
        
        heartsBackground.appendChild(heart);
    }
}

// Create floating hearts for page 2
function createHeartsPage2() {
    const heartsBackground2 = document.getElementById('heartsBackground2');
    const heartCount = 20;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = '❤️';
        
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = (Math.random() * 10) + 's';
        heart.style.animationDuration = (Math.random() * 5 + 8) + 's';
        
        heartsBackground2.appendChild(heart);
    }
}

// Create particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        const tx = (Math.random() - 0.5) * 200;
        const ty = (Math.random() - 0.5) * 200;
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        
        particle.style.animationDelay = (Math.random() * 15) + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// ========== PAGE 2 INTERACTIVE ELEMENTS ==========

const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');
const questionContainer = document.querySelector('.question');
const answerButtons = document.getElementById('answerButtons');
const finalImageContainer = document.getElementById('finalImageContainer');

// Questions with their button types
const confirmationSteps = [
    { question: "Are you sure Punpun? 🥺", buttonText: "Yes", buttonType: "yes" },
    { question: "Really sure Punpun? 💔", buttonText: "Yes", buttonType: "yes" },
    { question: "Will you reconsider Punpun Islam? 🙏", buttonText: "No", buttonType: "no" },
    { question: "Are you confident? 😢", buttonText: "Yes", buttonType: "yes" },
    { question: "100% sure Gungun??? 😭", buttonText: "Yes", buttonType: "yes" },
    { question: "Won't you think again Gungun? 💕", buttonText: "No", buttonType: "no" },
    { question: "Can you give it another thought? ❤️", buttonText: "No", buttonType: "no" },
    { question: "Final answer Gungun? 😔", buttonText: "Yes", buttonType: "yes" },
    { question: "Absolutely certain? 🥺", buttonText: "Yes", buttonType: "yes" },
    { question: "No doubt at all Gungun? 💔", buttonText: "Yes", buttonType: "yes" }
];

let currentStep = -1;
let isDragging = false;

// Yes button moves when pressed/clicked
yesButton.addEventListener('mousedown', (e) => {
    e.preventDefault();
    moveYesButtonNearby();
});

yesButton.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveYesButtonNearby();
});

function moveYesButtonNearby() {
    const currentLeft = parseFloat(yesButton.style.left) || 30;
    const currentTop = parseFloat(yesButton.style.top) || 50;
    
    // Move within a smaller range (15-45% horizontally, 35-65% vertically)
    const newLeft = Math.random() * 30 + 15; // 15% to 45%
    const newTop = Math.random() * 30 + 35;  // 35% to 65%
    
    yesButton.style.left = newLeft + '%';
    yesButton.style.top = newTop + '%';
}

// No button shows next confirmation step
noButton.addEventListener('click', () => {
    showNextConfirmation();
});

function showNextConfirmation() {
    currentStep++;
    
    if (currentStep >= confirmationSteps.length) {
        // Show final image
        showFinalImage();
        return;
    }
    
    const step = confirmationSteps[currentStep];
    questionContainer.textContent = step.question;
    
    // Update buttons based on question - always centered under question
    if (step.buttonType === "yes") {
        answerButtons.innerHTML = `
            <button class="yes-button center-button" id="confirmYesButton">${step.buttonText}</button>
        `;
        const confirmYesBtn = document.getElementById('confirmYesButton');
        confirmYesBtn.addEventListener('click', showNextConfirmation);
    } else {
        answerButtons.innerHTML = `
            <button class="no-button center-button" id="confirmNoButton">${step.buttonText}</button>
        `;
        const confirmNoBtn = document.getElementById('confirmNoButton');
        confirmNoBtn.addEventListener('click', showNextConfirmation);
    }
}

function showFinalImage() {
    // Hide question and buttons
    questionContainer.classList.add('hidden');
    answerButtons.classList.add('hidden');
    
    // Hide roaming image and explosion
    roamingImage.style.display = 'none';
    explosionGif.style.display = 'none';
    
    // Show final image
    finalImageContainer.classList.remove('hidden');
    
    // Handle image error
    document.getElementById('finalImage').addEventListener('error', function() {
        this.style.display = 'none';
    });
}

// ========== ROAMING IMAGE WITH GIF EXPLOSION ==========

const roamingImage = document.getElementById('roamingImage');
const explosionGif = document.getElementById('explosionGif');

function initializeRoamingImage() {
    // Set initial random position
    repositionImage();
    
    // Handle image error
    roamingImage.addEventListener('error', function() {
        this.style.display = 'none';
    });
    
    // Handle explosion GIF error
    explosionGif.addEventListener('error', function() {
        this.style.display = 'none';
    });
    
    // Click to show explosion
    roamingImage.addEventListener('click', showExplosion);
}

function repositionImage() {
    const container = document.querySelector('#page2 .container');
    const containerRect = container.getBoundingClientRect();
    
    const maxX = containerRect.width - 150;
    const maxY = containerRect.height - 150;
    
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    
    roamingImage.style.left = newX + 'px';
    roamingImage.style.top = newY + 'px';
}

function showExplosion(e) {
    console.log('Click detected on punpun image!');
    
    // Get current position
    const rect = roamingImage.getBoundingClientRect();
    const container = document.querySelector('#page2 .container');
    const containerRect = container.getBoundingClientRect();
    
    // Position explosion GIF at image location (centered)
    const explosionLeft = rect.left - containerRect.left - 25;
    const explosionTop = rect.top - containerRect.top - 25;
    
    explosionGif.style.left = explosionLeft + 'px';
    explosionGif.style.top = explosionTop + 'px';
    
    console.log('Explosion positioned at:', explosionLeft, explosionTop);
    
    // Hide image and show explosion
    roamingImage.classList.add('hidden');
    explosionGif.classList.add('show');
    
    console.log('Playing explosion...');
    
    // After explosion animation (adjust timing to match your GIF duration)
    setTimeout(() => {
        console.log('Explosion finished, repositioning image...');
        
        // Hide explosion
        explosionGif.classList.remove('show');
        
        // Move image to new position
        repositionImage();
        
        // Show image again
        roamingImage.classList.remove('hidden');
        
        console.log('Image repositioned to:', roamingImage.style.left, roamingImage.style.top);
    }, 1000); // Adjust this to match your explosion.gif duration
}

// Initialize page 1 animations
window.addEventListener('load', function() {
    createBlocks();
    createHearts();
    createParticles();
});

// Add sparkle effect on mouse move
document.addEventListener('mousemove', function(e) {
    if (Math.random() > 0.9) {
        const sparkle = document.createElement('div');
        sparkle.className = 'particle';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.setProperty('--tx', (Math.random() - 0.5) * 100 + 'px');
        sparkle.style.setProperty('--ty', (Math.random() - 0.5) * 100 + 'px');
        sparkle.style.animationDuration = '2s';
        
        const particlesContainer = document.getElementById('particles');
        if (particlesContainer) {
            particlesContainer.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 2000);
        }
    }
});
