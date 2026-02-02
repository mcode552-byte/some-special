const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const question = document.getElementById('question');
const song = document.getElementById('proposal-song');

// No button ke messages
const messages = ["Wait... are you sure? 🤨", "Really? Think again! 🧐", "Nice try! 😉", "You can't escape love! ❤️", "Nope, not happening! 🙅‍♂️"];
let messageIndex = 0;

// Message box setup
const msgBox = document.createElement('div');
msgBox.id = 'message-box';
document.body.appendChild(msgBox);

// --- NO BUTTON LOGIC ---
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.position = "fixed";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    msgBox.style.display = 'block';
    msgBox.innerText = messages[messageIndex];
    msgBox.style.left = `${x}px`;
    msgBox.style.top = `${y - 40}px`;
    messageIndex = (messageIndex + 1) % messages.length;
});

// --- YES BUTTON LOGIC (Yahan paste karna tha) ---
yesBtn.addEventListener('click', () => {
    if (song) {
        song.play().catch(e => console.log("Music error"));
    }

    question.innerHTML = "Yay! I knew you'd say yes! 🎉💖";
    noBtn.style.display = "none";
    msgBox.style.display = "none";
    document.body.style.backgroundColor = "#ffccd5";

    // Celebration/Confetti logic
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;

    const frame = () => {
        confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0, y: 0.8 }, colors: ['#ff4d6d', '#ffffff'] });
        confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1, y: 0.8 }, colors: ['#ff4d6d', '#ffffff'] });

        if (Date.now() < animationEnd) {
            requestAnimationFrame(frame);
        }
    };
    if (typeof confetti === 'function') frame();
});