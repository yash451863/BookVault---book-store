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
    const formStatus = document.getElementById('formStatus');
    const statusMessages = {
        success: {
            className: 'is-success',
            text: 'Thank you for your message! Your inquiry has been saved successfully.'
        },
        validation_error: {
            className: 'is-error',
            text: 'Please fill in all required fields with valid details and try again.'
        },
        save_error: {
            className: 'is-error',
            text: 'We could not save your message right now. Please try again in a moment.'
        },
        invalid_request: {
            className: 'is-error',
            text: 'Please submit the contact form to send your message.'
        }
    };

    const urlParams = new URLSearchParams(window.location.search);
    const status = urlParams.get('status');

    if (formStatus && statusMessages[status]) {
        formStatus.hidden = false;
        formStatus.className = `form-status ${statusMessages[status].className}`;
        formStatus.textContent = statusMessages[status].text;

        if (window.history.replaceState) {
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }

    if (contactForm.dataset.serverSubmit === 'true') {
        contactForm.addEventListener('submit', function() {
            if (!contactForm.checkValidity()) {
                return;
            }

            const submitBtn = contactForm.querySelector('.submit-btn');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';
            }
        });
    } else {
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
const bookItems = document.querySelectorAll('.book-item');

filterCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        const checkedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value);
        const checkedPrices = Array.from(document.querySelectorAll('input[name="price"]:checked')).map(cb => cb.value);
        const checkedRatings = Array.from(document.querySelectorAll('input[name="rating"]:checked')).map(cb => cb.value);
        
        bookItems.forEach(book => {
            const bookCategory = book.getAttribute('data-category') || '';
            const bookPrice = parseFloat(book.getAttribute('data-price') || 0);
            const bookRating = book.getAttribute('data-rating') || '';

            const bookCategoriesArray = bookCategory.split(' ');
            
            const categoryMatch = checkedCategories.length === 0 || checkedCategories.some(cat => bookCategoriesArray.includes(cat));
            
            let priceMatch = checkedPrices.length === 0;
            if (!priceMatch) {
                priceMatch = checkedPrices.some(range => {
                    if (range === '0-15') return bookPrice >= 0 && bookPrice <= 15;
                    if (range === '15-30') return bookPrice > 15 && bookPrice <= 30;
                    if (range === '30-50') return bookPrice > 30 && bookPrice <= 50;
                    if (range === '50+') return bookPrice > 50;
                    return false;
                });
            }
            
            const ratingMatch = checkedRatings.length === 0 || checkedRatings.includes(bookRating);
            
            book.style.display = (categoryMatch && priceMatch && ratingMatch) ? 'block' : 'none';
        });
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

// ===== HEADER SCROLL ANIMATION =====
const header = document.querySelector('.header');

if (header) {
    let headerAnimationFrame = null;

    const updateHeaderAnimation = () => {
        const scrollY = window.scrollY || window.pageYOffset || 0;
        const baseDistance = document.body.classList.contains('home-page') ? 110 : 36;
        const maxScrollDistance = (header.offsetHeight * 2.6) + baseDistance;
        const progress = Math.min(scrollY / maxScrollDistance, 1);

        document.documentElement.style.setProperty('--header-scroll-progress', progress.toFixed(3));
        header.classList.toggle('is-scrolled', scrollY > 24);
        headerAnimationFrame = null;
    };

    const requestHeaderAnimation = () => {
        if (headerAnimationFrame !== null) {
            return;
        }
        headerAnimationFrame = window.requestAnimationFrame(updateHeaderAnimation);
    };

    window.addEventListener('scroll', requestHeaderAnimation, { passive: true });
    window.addEventListener('resize', requestHeaderAnimation);
    window.addEventListener('load', requestHeaderAnimation);

    window.setTimeout(() => {
        header.classList.add('scroll-animations-ready');
        updateHeaderAnimation();
    }, 750);

    updateHeaderAnimation();
}

// ===== AUTHOR REGISTRATION MODAL =====
const authorModal = document.getElementById('authorRegModal');
const signupBtn = document.querySelector('.signup-btn');
const closeModal = document.querySelector('.close-modal');

if (signupBtn && authorModal) {
    signupBtn.addEventListener('click', () => {
        authorModal.style.display = 'block';
    });
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries, obs) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            obs.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.book-item, .author-card, .blog-post, .feature-item').forEach(el => {
    observer.observe(el);
});

if (closeModal) {
    closeModal.addEventListener('click', () => {
        authorModal.style.display = 'none';
    });
}

window.addEventListener('click', (e) => {
    if (e.target === authorModal) {
        authorModal.style.display = 'none';
    }
});

console.log('BookVault JS loaded successfully!');
const authorRegForm = document.getElementById('authorRegForm');
if (authorRegForm) {
    authorRegForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Registration submitted successfully! We will review your application.');
        authorModal.style.display = 'none';
        authorRegForm.reset();
    });
}

// ===== AI CHATBOT FUNCTIONALITY =====
const chatbotToggler = document.getElementById('chatbotToggler');
const chatbotWindow = document.getElementById('chatbotWindow');
const closeChat = document.getElementById('closeChat');
const chatInput = document.getElementById('chatInput');
const sendMessageBtn = document.getElementById('sendMessage');
const chatBody = document.getElementById('chatBody');

if (chatbotToggler && chatbotWindow) {
    // Toggle Chat Window
    chatbotToggler.addEventListener('click', () => {
        chatbotWindow.classList.toggle('active');
    });

    closeChat.addEventListener('click', () => {
        chatbotWindow.classList.remove('active');
    });

    // Add Message to DOM
    const addMessage = (message, sender) => {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', sender === 'user' ? 'user-message' : 'ai-message');
        messageDiv.innerHTML = `<p>${message}</p>`;
        chatBody.appendChild(messageDiv);
        chatBody.scrollTop = chatBody.scrollHeight; // Auto-scroll to bottom
    };

    // Basic AI logic (Mock response)
    const handleAIResponse = (userText) => {
        const lowerText = userText.toLowerCase();
        let response = "I'm sorry, I didn't quite catch that. Could you ask about a specific book, genre, or author?";
        
        if (lowerText.includes('hello') || lowerText.includes('hi') || lowerText.includes('hey')) {
            response = "Hello! Welcome to BookVault! How can I assist you with your reading goals today?";
        } else if (lowerText.includes('recommend') || lowerText.includes('book') || lowerText.includes('read')) {
            response = "I highly recommend 'Atomic Habits' by James Clear if you're into self-help, or 'The Midnight Library' for a great fiction read!";
        } else if (lowerText.includes('author') || lowerText.includes('writer')) {
            response = "We have many great authors! Are you looking for J.K. Rowling, Matt Haig, Stephen King, or someone else?";
        } else if (lowerText.includes('price') || lowerText.includes('cost') || lowerText.includes('discount')) {
            response = "Our books typically range from $10 to $30. Be sure to check out our 'Deals of the Week' on the home page for special discounts!";
        }

        // Simulate typing delay
        setTimeout(() => {
            addMessage(response, 'ai');
        }, 800); 
    };

    // Handle sending message
    const handleSendMessage = () => {
        const text = chatInput.value.trim();
        if (text === '') return;

        addMessage(text, 'user');
        chatInput.value = '';
        
        handleAIResponse(text);
    };

    sendMessageBtn.addEventListener('click', handleSendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    });
}
