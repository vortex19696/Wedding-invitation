const waxSeal = document.getElementById('waxSeal');
const envelopeWrapper = document.getElementById('envelopeWrapper');
const mainContent = document.getElementById('mainContent');

// 1. OPEN ENVELOPE AND REVEAL SITE
waxSeal.addEventListener('click', () => {
    envelopeWrapper.classList.add('open');
    
    setTimeout(() => {
        // Unhide the scroll content container
        mainContent.classList.remove('hidden');
        
        // Initialize the Animate On Scroll Library
        AOS.init({
            duration: 1000, 
            once: false,    
            mirror: true    
        });
    }, 800);
});

// 2. THE LIVE COUNTDOWN TIMER
const weddingDate = new Date("September 27, 2026 18:00:00").getTime();

const updateCountdown = () => {
    const now = new Date().getTime();
    const timeLeft = weddingDate - now;

    if (timeLeft < 0) {
        document.querySelector('.timer').innerHTML = "<h3>The Big Day Has Arrived!</h3>";
        return;
    }

    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = days.toString().padStart(2, '0');
    document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
    document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
};

updateCountdown();
setInterval(updateCountdown, 1000);