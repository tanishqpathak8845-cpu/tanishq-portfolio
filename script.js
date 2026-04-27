let typeSound;

const roles = [
    "BCA STUDENT",
    "PYTHON DEVELOPER",
    "WEB DEVELOPER",
    "CODING IN C ",
    "CODING IN C++",
    "FUTURE DEVELOPER",
];

let roleIndex = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {

    let fullText = roles[roleIndex];

    // typing / deleting logic
    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;

        if (typeSound) {
            typeSound.currentTime = 0;
            typeSound.play();
        }
    }

    // substring AFTER updating index (IMPORTANT FIX)
    let currentText = fullText.substring(0, charIndex);
    document.getElementById("typing").innerHTML = currentText;

    let speed = isDeleting ? 40 : 90;

    // full word typed
    if (!isDeleting && charIndex === fullText.length) {
        isDeleting = true;
        speed = 1500;
    }
    // fully deleted                                   
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

window.onload = function () {
    typeSound = document.getElementById("typeSound");
    typeEffect();
};
document.addEventListener("click", () => {
    if (typeSound) {
        typeSound.play().then(() => {
            typeSound.pause();
            typeSound.currentTime = 0;
        });
    }
}, { once: true });



// open/close chat
function toggleChat() {
    let chat = document.getElementById("chatbox");
    chat.style.display = (chat.style.display === "block") ? "none" : "block";
}

// enter press
function handleEnter(e) {
    if (e.key === "Enter") {
        sendMessage();
    }
}

// add message to chat
function addMessage(text) {
    let chatBody = document.getElementById("chat-body");
    let p = document.createElement("p");
    p.innerText = text;
    chatBody.appendChild(p);
    chatBody.scrollTop = chatBody.scrollHeight;
}


async function sendMessage() {
    let input = document.getElementById("userInput");
    let msg = input.value.trim();

    if (msg === "") return;

    addMessage("You: " + msg);
    input.value = "";

    addMessage("Jarvis: Thinking...");

    try {
        let res = await fetch("http://localhost:3000/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: msg })
        });

        let data = await res.json();

        // last message update karo
        let messages = document.querySelectorAll("#chat-body p");
        messages[messages.length - 1].innerText =
            "Jarvis: " + data.reply;

    } catch (error) {
        let messages = document.querySelectorAll("#chat-body p");
        messages[messages.length - 1].innerText =
            "Jarvis: Server connect nahi ho raha 😅";
    }
}
const canvas = document.getElementById("network");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let mouse = { x: null, y: null };

// particles create
for (let i = 0; i < 120; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5
    });
}

// mouse interaction
window.addEventListener("mousemove", (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

// animation
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // particles move
    particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // wall bounce
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "#00ffcc";
        ctx.fill();

        // mouse attraction
        let dx = p.x - mouse.x;
        let dy = p.y - mouse.y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
            p.x -= dx * 0.02;
            p.y -= dy * 0.02;
        }

        // connect lines
        particles.forEach(p2 => {
            let dx = p.x - p2.x;
            let dy = p.y - p2.y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 100) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = "rgba(0,255,204,0.2)";
                ctx.stroke();
            }
        });
    });

    requestAnimationFrame(animate);
}

animate();

// resize fix
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

const toggleBtn = document.getElementById("themeToggle");
const body = document.body;

toggleBtn.onclick = () => {
    body.classList.toggle("light-mode");
    body.classList.toggle("dark-mode");

    let currentTheme = body.classList.contains("light-mode")
        ? "light-mode"
        : "dark-mode";

    // save theme
    localStorage.setItem("theme", currentTheme);

    // icon change
    toggleBtn.innerHTML = currentTheme === "light-mode" ? "☀️" : "🌙";
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");

            // 🔥 SKILLS ANIMATION
            const bars = entry.target.querySelectorAll(".progress");
            bars.forEach(bar => {
                let width = bar.getAttribute("data-width");
                bar.style.width = width;
            });

            // 🔥 STATS COUNTER
            if (entry.target.classList.contains("stats")) {
                const counters = entry.target.querySelectorAll(".count");

                counters.forEach(counter => {
                    let target = +counter.getAttribute("data-target");
                    let count = 0;

                    let update = () => {
                        let increment = target / 50;
                        count += increment;

                        if (count < target) {
                            counter.innerText = Math.floor(count);
                            requestAnimationFrame(update);
                        } else {
                            counter.innerText = target;
                        }
                    };

                    update();
                });
            }
        }

    });
}, {
    threshold: 0.3
});

document.querySelectorAll(".hidden").forEach(el => observer.observe(el));

const skillSection = document.querySelector(".skills");
const skillBars = document.querySelectorAll(".progress");

// hover enter
skillSection.addEventListener("mouseenter", () => {
    skillBars.forEach(bar => {
        let width = bar.getAttribute("data-width");
        bar.style.width = width;
    });
});

// hover leave (optional reset)
skillSection.addEventListener("mouseleave", () => {
    skillBars.forEach(bar => {
        bar.style.width = "0%";
    });
});

function hireMe() {
    let message = "Hi Tanishq, I want to hire you for a project.";

    // WhatsApp link (अपना number डालना ⚠️)
    let phone = "919696407093";

    let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
}

function sendMsg() {
    let btn = document.getElementById("sendBtn");

    let name = document.getElementById("name").value.trim();
    let message = document.getElementById("message").value.trim();

    let phone = "919696407093";

    if (name === "" || message === "") {
        alert("Please fill all fields 😅");
        return;
    }

    // 🔥 loading state
    btn.innerText = "Sending...";
    btn.classList.add("loading");

    let text = `Hi, I am ${name}. I saw your portfolio and want to connect. ${message}`;

    let url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    // delay for animation
    setTimeout(() => {
        btn.innerText = "Sent ✔";
        btn.classList.remove("loading");
        btn.classList.add("success");

        window.open(url, "_blank");

        // reset button after 2 sec
        setTimeout(() => {
            btn.innerText = "Send";
            btn.classList.remove("success");
        }, 2000);

    }, 1000);
}


function openProject() {
    document.getElementById("projectPopup").style.display = "block";
}

function closeProject() {
    document.getElementById("projectPopup").style.display = "none";
}

// function openNewsPopup() {
//     document.getElementById("newsPopup").style.display = "block";
// }

// function closeNewsPopup() {
//     document.getElementById("newsPopup").style.display = "none";
// }

function toggleNews(btn) {
    let popup = btn.parentElement.querySelector(".news-inline");

    if (popup.style.display === "block") {
        popup.style.display = "none";
    } else {
        popup.style.display = "block";
    }
}

window.addEventListener("scroll", () => {
    let scrollTop = document.documentElement.scrollTop;
    let scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    let progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("progressBar").style.width = progress + "%";
});