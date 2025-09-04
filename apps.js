// DOM Content Loaded
        document.addEventListener('DOMContentLoaded', function() {
            // Preloader
            const loader = document.querySelector('.loader');
            setTimeout(function() {
                loader.classList.add('hidden');
            }, 1500);
            
            // Sticky Header
            const header = document.getElementById('header');
            window.addEventListener('scroll', function() {
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
            
            // Mobile Menu Toggle
            const hamburger = document.querySelector('.hamburger');
            const navMenu = document.querySelector('.nav-menu');
            
            hamburger.addEventListener('click', function() {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
            
            // Close mobile menu when clicking on a link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
            
            // Testimonial Slider
            const testimonialDots = document.querySelectorAll('.testimonial-dot');
            const testimonials = document.querySelectorAll('.testimonial');
            
            testimonialDots.forEach(dot => {
                dot.addEventListener('click', function() {
                    const index = this.getAttribute('data-index');
                    
                    // Remove active class from all testimonials and dots
                    testimonials.forEach(testimonial => testimonial.classList.remove('active'));
                    testimonialDots.forEach(dot => dot.classList.remove('active'));
                    
                    // Add active class to current testimonial and dot
                    testimonials[index].classList.add('active');
                    this.classList.add('active');
                });
            });
            
            // Auto rotate testimonials
            let testimonialIndex = 0;
            setInterval(() => {
                testimonialIndex = (testimonialIndex + 1) % testimonials.length;
                
                testimonials.forEach(testimonial => testimonial.classList.remove('active'));
                testimonialDots.forEach(dot => dot.classList.remove('active'));
                
                testimonials[testimonialIndex].classList.add('active');
                testimonialDots[testimonialIndex].classList.add('active');
            }, 5000);
            
            // Gallery Filter
            const filterItems = document.querySelectorAll('.filter-item');
            const galleryItems = document.querySelectorAll('.gallery-item');
            
            filterItems.forEach(item => {
                item.addEventListener('click', function() {
                    const filter = this.getAttribute('data-filter');
                    
                    // Remove active class from all filter items
                    filterItems.forEach(item => item.classList.remove('active'));
                    
                    // Add active class to current filter item
                    this.classList.add('active');
                    
                    // Show/hide gallery items based on filter
                    galleryItems.forEach(galleryItem => {
                        if (filter === 'all' || galleryItem.getAttribute('data-category') === filter) {
                            galleryItem.style.display = 'block';
                        } else {
                            galleryItem.style.display = 'none';
                        }
                    });
                });
            });
            
            // Lightbox Gallery
            const lightbox = document.querySelector('.lightbox');
            const lightboxImg = document.querySelector('.lightbox-img');
            const lightboxCaption = document.querySelector('.lightbox-caption');
            const lightboxClose = document.querySelector('.lightbox-close');
            const lightboxPrev = document.querySelector('.lightbox-control.prev');
            const lightboxNext = document.querySelector('.lightbox-control.next');
            let currentImageIndex = 0;
            const images = [];
            
            // Collect all gallery images for lightbox
            galleryItems.forEach(item => {
                images.push({
                    src: item.querySelector('img').src,
                    title: item.querySelector('h4').textContent,
                    id: item.querySelector('p').textContent
                });
            });
            
            // Open lightbox when clicking on gallery image
            galleryItems.forEach((item, index) => {
                item.addEventListener('click', function() {
                    currentImageIndex = index;
                    updateLightbox();
                    lightbox.classList.add('open');
                });
            });
            
            // Close lightbox
            lightboxClose.addEventListener('click', function() {
                lightbox.classList.remove('open');
            });
            
            // Navigate lightbox
            lightboxPrev.addEventListener('click', function() {
                currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
                updateLightbox();
            });
            
            lightboxNext.addEventListener('click', function() {
                currentImageIndex = (currentImageIndex + 1) % images.length;
                updateLightbox();
            });
            
            function updateLightbox() {
                lightboxImg.src = images[currentImageIndex].src;
                lightboxCaption.textContent = `${images[currentImageIndex].title} - ${images[currentImageIndex].id}`;
            }
            
            // Close lightbox when clicking outside content
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) {
                    lightbox.classList.remove('open');
                }
            });
            
            // Back to Top Button
            const backToTopBtn = document.querySelector('.back-to-top');
            
            window.addEventListener('scroll', function() {
                if (window.scrollY > 300) {
                    backToTopBtn.classList.add('active');
                } else {
                    backToTopBtn.classList.remove('active');
                }
            });
            
            backToTopBtn.addEventListener('click', function(e) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
            
            // Image Search Functionality
            const searchInput = document.querySelector('.search-input');
            const searchBtn = document.querySelector('.search-btn');
            
            searchBtn.addEventListener('click', function() {
                const searchTerm = searchInput.value.trim().toLowerCase();
                
                if (searchTerm) {
                    let found = false;
                    
                    galleryItems.forEach(item => {
                        const id = item.querySelector('p').textContent.toLowerCase();
                        
                        if (id.includes(searchTerm)) {
                            item.style.display = 'block';
                            found = true;
                            
                            // Scroll to the found item
                            item.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            
                            // Highlight the found item
                            item.style.boxShadow = '0 0 0 3px var(--secondary)';
                            setTimeout(() => {
                                item.style.boxShadow = 'none';
                            }, 2000);
                        } else {
                            item.style.display = 'none';
                        }
                    });
                    
                    if (!found) {
                        alert('No images found with that ID.');
                        galleryItems.forEach(item => {
                            item.style.display = 'block';
                        });
                    }
                }
            });
            
            // Contact Form Submission
            const contactForm = document.getElementById('contactForm');
            
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Simple form validation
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
        });
