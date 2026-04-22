const slider = document.getElementById('slider');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Kitna scroll karna hai (Card width + Gap)
const scrollAmount = 380; 

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        slider.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });
}

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        slider.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });
}

// Optional: Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key === "ArrowRight" && nextBtn) nextBtn.click();
    if (e.key === "ArrowLeft" && prevBtn) prevBtn.click();
});

// --- COUNTDOWN LOGIC ---
// Ek future date set karein (Misaal ke taur par: Aaj se 34 din baad)
const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 34); 

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // Time calculations
    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distance % (1000 * 60)) / 1000);

    // HTML update karein (Padding zero ke saath: e.g. 08H)
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (daysEl) daysEl.innerHTML = d.toString().padStart(2, '0') + "D";
    if (hoursEl) hoursEl.innerHTML = h.toString().padStart(2, '0') + "H";
    if (minutesEl) minutesEl.innerHTML = m.toString().padStart(2, '0') + "M";
    if (secondsEl) secondsEl.innerHTML = s.toString().padStart(2, '0') + "S";

    // Agar countdown khatam ho jaye
    if (distance < 0) {
        clearInterval(timerInterval);
        const timerContainer = document.querySelector('.timer-container');
        if (timerContainer) {
            timerContainer.innerHTML = "EXPIRED";
        }
    }
}

// Har 1 second mein function chalao
const timerInterval = setInterval(updateCountdown, 1000);

// Pehli baar turant chalao taaki 00 na dikhe
updateCountdown();

// ===== SHOP PAGE FUNCTIONALITY =====
// Add to Cart functionality
const addToCartBtns = document.querySelectorAll('.add-to-cart');
addToCartBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const bookItem = this.closest('.book-item');
        const bookTitle = bookItem.querySelector('h3').innerText;
        alert(`"${bookTitle}" added to cart!`);
        
        // Update cart badge
        const cartBadge = document.querySelector('.icon-item .badge');
        if (cartBadge) {
            cartBadge.innerText = parseInt(cartBadge.innerText) + 1;
        }
    });
});

// Sort functionality
const sortSelect = document.getElementById('sort');
if (sortSelect) {
    sortSelect.addEventListener('change', function() {
        console.log('Sorted by: ' + this.value);
        // Sorting logic here
    });
}

// ===== CONTACT FORM FUNCTIONALITY =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        if (name && email && message) {
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });
}

// Newsletter subscription
const newsletterForms = document.querySelectorAll('.newsletter-form');
newsletterForms.forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        if (email) {
            alert('Thank you for subscribing!');
            form.reset();
        }
    });
});

// ===== WISHLIST FUNCTIONALITY =====
const wishlistBtns = document.querySelectorAll('.material-icons');
const wishlistIcon = document.querySelector('.icon-item:nth-child(2) .material-icons');

if (wishlistIcon) {
    wishlistIcon.addEventListener('click', function() {
        const badge = this.parentElement.querySelector('.badge');
        alert('Added to wishlist!');
        if (badge) {
            badge.innerText = parseInt(badge.innerText) + 1;
        }
    });
}

// ===== USER ACCOUNT FUNCTIONALITY =====
const userIcon = document.querySelector('.user-icon');
if (userIcon) {
    userIcon.addEventListener('click', function() {
        alert('Please log in to your account');
    });
}

// ===== SMOOTH SCROLL FOR NAVIGATION =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ===== FILTER FUNCTIONALITY =====
const filterCheckboxes = document.querySelectorAll('.filter-group input[type="checkbox"]');
filterCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        console.log('Filter changed: ' + this.parentElement.innerText);
        // Filter logic here
    });
});

// ===== SEARCH FUNCTIONALITY =====
const searchInput = document.querySelector('.search-box input');
const searchBtn = document.querySelector('.search-btn');

if (searchBtn) {
    searchBtn.addEventListener('click', function() {
        const query = searchInput.value;
        if (query) {
            console.log('Searching for: ' + query);
            alert('Searching for: ' + query);
        }
    });
}

// ===== RESPONSIVE MENU =====
window.addEventListener('resize', function() {
    if (window.innerWidth < 768) {
        // Mobile menu logic
        console.log('Mobile view activated');
    }
});

// ===== PAGE LOAD ANIMATION =====
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
});

// Add fade-in effect on page load
document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.book-item, .author-card, .blog-post, .faq-item');
    elements.forEach((el, index) => {
        el.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s both`;
    });
});

// ===== FAVORITE FUNCTIONALITY =====
document.querySelectorAll('.material-icons').forEach(icon => {
    if (icon.innerText === 'favorite_border') {
        icon.addEventListener('click', function() {
            if (this.innerText === 'favorite_border') {
                this.innerText = 'favorite';
                this.style.color = '#EF633A';
                alert('Added to favorites!');
            } else {
                this.innerText = 'favorite_border';
                this.style.color = 'white';
                alert('Removed from favorites!');
            }
        });
    }
});

// ===== ACTIVE PAGE INDICATOR =====
const currentLocation = location.pathname;
const menuItems = document.querySelectorAll('.nav-links a');
menuItems.forEach(item => {
    if (item.getAttribute('href') === currentLocation || 
        (currentLocation.includes('index.html') && item.getAttribute('href') === 'index.html') ||
        (currentLocation === '/' && item.getAttribute('href') === 'index.html')) {
        item.classList.add('active');
    } else {
        item.classList.remove('active');
    }
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.book-item, .author-card, .blog-post, .feature-item').forEach(el => {
    observer.observe(el);
});

console.log('BookVault JS loaded successfully!');