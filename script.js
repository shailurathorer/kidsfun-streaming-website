// Function to make the Hero button wobble when clicked
function playWobble() {
    const btn = document.querySelector('.cta-btn');
    btn.style.transform = "scale(0.9)";
    
    setTimeout(() => {
        btn.style.transform = "scale(1.1)";
        alert("✨ Let's start the adventure! ✨");
    }, 100);
    
    setTimeout(() => {
        btn.style.transform = "scale(1)";
    }, 200);
}

// Hover effect to change card border color dynamically
const cards = document.querySelectorAll('.char-card');

cards.forEach(card => {
    const color = card.getAttribute('data-color');
    
    card.addEventListener('mouseenter', () => {
        card.style.borderColor = color;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.borderColor = '#ddd';
    });
});