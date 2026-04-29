<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Us - BookVault</title>
    <link rel="stylesheet" href="css/style.css">
    <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@700&family=Roboto:wght@400;700&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" crossorigin="anonymous" referrerpolicy="no-referrer">
</head>
<body>
    <header class="header">
        <div class="container nav-wrapper">
            <a href="index.html" class="logo" aria-label="BookVault home">
                <span class="logo-box">B</span>
                <span class="logo-text" data-replace="BookVault">
                    <span>BookVault</span>
                </span>
            </a>
            <nav class="nav-links">
                <a href="index.html">Home</a>
                <a href="shop.html">Shop</a>
                <a href="author.html">Author</a>
                <a href="blog.html">Blog</a>
                <a href="contact.html" class="active">Contact</a>
            </nav>
            <div class="nav-icons">
                <div class="icon-item"><span class="material-icons">shopping_cart</span><span class="badge">0</span></div>
                <div class="icon-item"><span class="material-icons">favorite_border</span><span class="badge">0</span></div>
                <div class="icon-item user-icon"><span class="material-icons">account_circle</span></div>
            </div>
        </div>
    </header>

    <section class="contact-hero">
        <div class="container">
            <h1>Get In Touch</h1>
            <p>We'd love to hear from you. Send us a message!</p>
        </div>
    </section>

    <section class="contact-container">
        <div class="container">
            <div class="contact-layout">
                <div class="contact-info">
                    <div class="info-box">
                        <div class="icon">
                            <span class="material-icons">location_on</span>
                        </div>
                        <div class="content">
                            <h3>Address</h3>
                            <p>123 Book Street<br>New York, NY 10001<br>United States</p>
                        </div>
                    </div>

                    <div class="info-box">
                        <div class="icon">
                            <span class="material-icons">phone</span>
                        </div>
                        <div class="content">
                            <h3>Phone</h3>
                            <p>Main: +1 (800) 123-4567<br>Support: +1 (800) 987-6543<br>Available 9AM - 6PM EST</p>
                        </div>
                    </div>

                    <div class="info-box">
                        <div class="icon">
                            <span class="material-icons">email</span>
                        </div>
                        <div class="content">
                            <h3>Email</h3>
                            <p>General: info@bookvault.com<br>Support: support@bookvault.com<br>Partnership: business@bookvault.com</p>
                        </div>
                    </div>

                    <div class="info-box">
                        <div class="icon">
                            <span class="material-icons">schedule</span>
                        </div>
                        <div class="content">
                            <h3>Business Hours</h3>
                            <p>Monday - Friday: 9:00 AM - 6:00 PM<br>Saturday: 10:00 AM - 4:00 PM<br>Sunday: Closed</p>
                        </div>
                    </div>

                    <div class="social-section">
                        <h3>Follow Us</h3>
                        <div class="social-icons">
                            <a href="#" class="social-link"><i class="fab fa-facebook"></i></a>
                            <a href="#" class="social-link"><i class="fab fa-twitter"></i></a>
                            <a href="#" class="social-link"><i class="fab fa-instagram"></i></a>
                            <a href="#" class="social-link"><i class="fab fa-linkedin"></i></a>
                            <a href="#" class="social-link"><i class="fab fa-youtube"></i></a>
                        </div>
                    </div>
                </div>

                <div class="contact-form-wrapper">
                    <div class="form-status" id="formStatus" hidden aria-live="polite"></div>

                    <form class="contact-form" id="contactForm" action="contact_submit.php" method="post" data-server-submit="true" accept-charset="UTF-8">
                        <div class="form-group">
                            <label for="name">Full Name *</label>
                            <input type="text" id="name" name="name" required>
                        </div>

                        <div class="form-group">
                            <label for="email">Email Address *</label>
                            <input type="email" id="email" name="email" required>
                        </div>

                        <div class="form-group">
                            <label for="phone">Phone Number</label>
                            <input type="tel" id="phone" name="phone">
                        </div>

                        <div class="form-group">
                            <label for="subject">Subject *</label>
                            <select id="subject" name="subject" required>
                                <option value="">Select a subject</option>
                                <option value="General Inquiry">General Inquiry</option>
                                <option value="Book Order">Book Order</option>
                                <option value="Technical Support">Technical Support</option>
                                <option value="Author Partnership">Author Partnership</option>
                                <option value="Feedback">Feedback</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label for="message">Message *</label>
                            <textarea id="message" name="message" rows="5" required></textarea>
                        </div>

                        <div class="form-group checkbox">
                            <input type="checkbox" id="subscribe" name="subscribe">
                            <label for="subscribe">Subscribe to our newsletter for book recommendations and updates</label>
                        </div>

                        <button type="submit" class="submit-btn">Send Message</button>
                    </form>

                    <div class="contact-map" aria-labelledby="mapTitle">
                        <div class="map-header">
                            <h3 id="mapTitle">Visit Our Store</h3>
                            <p>Plan your visit and find BookVault quickly with the map below.</p>
                        </div>
                        <div class="map-frame">
                            <iframe
                                title="BookVault location on map"
                                src="https://www.google.com/maps?q=123+Book+Street,+New+York,+NY+10001&z=15&output=embed"
                                loading="lazy"
                                allowfullscreen
                                referrerpolicy="no-referrer-when-downgrade"></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="faq-section">
        <div class="container">
            <h2>Frequently Asked Questions</h2>
            <div class="faq-grid">
                <div class="faq-item">
                    <h3>How can I place an order?</h3>
                    <p>Simply browse our shop, add books to your cart, and proceed to checkout. We accept all major credit cards and digital payment methods.</p>
                </div>
                <div class="faq-item">
                    <h3>What is your return policy?</h3>
                    <p>We offer a 30-day money-back guarantee on all purchases. If you're not satisfied, simply contact our support team.</p>
                </div>
                <div class="faq-item">
                    <h3>How long does shipping take?</h3>
                    <p>Standard shipping typically takes 5-7 business days. Express shipping is available for 2-3 business day delivery.</p>
                </div>
                <div class="faq-item">
                    <h3>Do you offer international shipping?</h3>
                    <p>Yes! We ship to over 150 countries worldwide. Shipping costs and delivery times vary by location.</p>
                </div>
                <div class="faq-item">
                    <h3>How can I become an author?</h3>
                    <p>Visit our Author page and click "Register as Author" to get started. We welcome both established and aspiring writers.</p>
                </div>
                <div class="faq-item">
                    <h3>Can I gift a book?</h3>
                    <p>Absolutely! We offer gift wrapping and personalized gift messages for all orders. Perfect for book lovers!</p>
                </div>
            </div>
        </div>
    </section>

    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h3>About BookVault</h3>
                    <p>Your ultimate destination for books and stories that inspire, entertain, and transform.</p>
                </div>
                <div class="footer-section">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="shop.html">Shop</a></li>
                        <li><a href="blog.html">Blog</a></li>
                        <li><a href="contact.html">Contact</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h3>Follow Us</h3>
                    <div class="social-icons">
                        <a href="#"><i class="fab fa-facebook"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-linkedin"></i></a>
                    </div>
                </div>
                <div class="footer-section">
                    <h3>Contact Info</h3>
                    <p>Email: info@bookvault.com</p>
                    <p>Phone: +1 (800) 123-4567</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2024 BookVault. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <script src="js/script.js"></script>
</body>
</html>
