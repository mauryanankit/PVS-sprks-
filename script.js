function toggleMenu() {
    const nav = document.getElementById("navMenu");
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}



document.addEventListener("mousemove", (e) => {
    const bulbs = document.querySelectorAll(".bulb");
    const x = (window.innerWidth / 2 - e.pageX) / 40;
    const y = (window.innerHeight / 2 - e.pageY) / 40;

    bulbs.forEach(bulb => {
        bulb.style.transform += ` translate(${x}px, ${y}px)`;
    });
});
// Subtle click feedback (optional)
document.querySelectorAll(".feature-card button").forEach(btn => {
    btn.addEventListener("click", () => {
        btn.innerText = "Loading...";
        setTimeout(() => {
            btn.innerText = "Read More";
        }, 800);
    });
});

// Scroll Reveal Animation
const items = document.querySelectorAll(".service-item");

const revealOnScroll = () => {
    items.forEach(item => {
        const top = item.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            item.classList.add("show");
        }
    });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Scroll reveal animation
const cards = document.querySelectorAll(".product-card");

const revealCards = () => {
    cards.forEach(card => {
        const top = card.getBoundingClientRect().top;
        if (top < window.innerHeight - 80) {
            card.classList.add("show");
        }
    });
};

window.addEventListener("scroll", revealCards);
window.addEventListener("load", revealCards);



const track = document.querySelector('.slider-track');
const slides = document.querySelectorAll('.slide');
let index = 0;

function autoSlide() {
  index++;
  if (index >= slides.length) {
    index = 0;
  }
  track.style.transform = `translateX(-${index * 100}%)`;
}

setInterval(autoSlide, 4000);


const buttons = document.querySelectorAll(".read-more");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".blog-card");
    card.classList.toggle("active");

    button.textContent = card.classList.contains("active")
      ? "Read Less"
      : "Read More";
  });
});


document.getElementById("year").textContent = new Date().getFullYear();



