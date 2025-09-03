// ===== LUXURY JEWELLERY WEBSITE JAVASCRIPT =====

$(document).ready(function() {
    
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // Counter Animation Function
    function animateCounters() {
        $('.counter-number').each(function() {
            const $this = $(this);
            const target = parseInt($this.data('target'));
            if (target) {
                $({ counter: 0 }).animate({ counter: target }, {
                    duration: 2000,
                    easing: 'swing',
                    step: function() {
                        $this.text(Math.floor(this.counter).toLocaleString());
                    },
                    complete: function() {
                        $this.text(target.toLocaleString());
                    }
                });
            }
        });

        // Animate hero counters
        $('.stat-number[data-count]').each(function() {
            const $this = $(this);
            const target = parseInt($this.data('count'));
            if (target) {
                $({ counter: 0 }).animate({ counter: target }, {
                    duration: 2000,
                    easing: 'swing',
                    step: function() {
                        $this.text(Math.floor(this.counter).toLocaleString());
                    },
                    complete: function() {
                        $this.text(target.toLocaleString());
                    }
                });
            }
        });
    }

    // Intersection Observer for counter animation
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('about-section')) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe the about section
    const aboutSection = document.querySelector('.about-section');
    if (aboutSection) {
        observer.observe(aboutSection);
    }

    // Animate hero counters on page load
    setTimeout(() => {
        $('.stat-number[data-count]').each(function() {
            const $this = $(this);
            const target = parseInt($this.data('count'));
            if (target) {
                $({ counter: 0 }).animate({ counter: target }, {
                    duration: 2000,
                    easing: 'swing',
                    step: function() {
                        $this.text(Math.floor(this.counter).toLocaleString());
                    },
                    complete: function() {
                        $this.text(target.toLocaleString());
                    }
                });
            }
        });
    }, 1000);
    
    // Navbar scroll effect
    $(window).scroll(function() {
        if ($(window).scrollTop() > 50) {
            $('.luxury-navbar').addClass('scrolled');
        } else {
            $('.luxury-navbar').removeClass('scrolled');
        }
    });
    
    // Smooth scrolling for navigation links
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000, 'easeInOutExpo');
        }
    });
    
    // Hero carousel custom controls
    $('#heroCarousel').on('slide.bs.carousel', function (e) {
        // Add fade effect to carousel items
        $(e.relatedTarget).addClass('carousel-fade-in');
        setTimeout(function() {
            $(e.relatedTarget).removeClass('carousel-fade-in');
        }, 600);
    });
    
    // Collection card hover effects
    $('.collection-card').hover(
        function() {
            $(this).find('.collection-image img').addClass('zoom-in');
        },
        function() {
            $(this).find('.collection-image img').removeClass('zoom-in');
        }
    );
    
    // Parallax effect for hero section
    $(window).scroll(function() {
        var scrolled = $(window).scrollTop();
        var parallax = $('.hero-slide');
        var speed = 0.5;
        
        parallax.each(function() {
            var yPos = -(scrolled * speed);
            $(this).css('transform', 'translateY(' + yPos + 'px)');
        });
    });
    
    // Counter animation for statistics
    function animateCounters() {
        $('.stat-number[data-count]').each(function() {
            var $this = $(this);
            var countTo = parseInt($this.attr('data-count'));

            if (!$this.hasClass('animated')) {
                $this.addClass('animated');

                $({ countNum: 0 }).animate({
                    countNum: countTo
                }, {
                    duration: 2000,
                    easing: 'easeInOutExpo',
                    step: function() {
                        if (countTo > 1000) {
                            $this.text(Math.floor(this.countNum).toLocaleString() + '+');
                        } else {
                            $this.text(Math.floor(this.countNum) + '+');
                        }
                    },
                    complete: function() {
                        if (countTo > 1000) {
                            $this.text(countTo.toLocaleString() + '+');
                        } else {
                            $this.text(countTo + '+');
                        }
                    }
                });
            }
        });
    }

    // Campaign banner functionality
    function initCampaignBanner() {
        // Check if campaign was previously closed
        if (localStorage.getItem('campaignClosed') === 'true') {
            $('#campaignBanner').hide();
            $('.luxury-navbar').addClass('no-campaign');
            return;
        }

        // Countdown timer
        updateCountdown();
        setInterval(updateCountdown, 60000); // Update every minute
    }

    function updateCountdown() {
        // Set campaign end date (example: 3 days from now)
        var endDate = new Date();
        endDate.setDate(endDate.getDate() + 3);

        var now = new Date();
        var timeLeft = endDate - now;

        if (timeLeft > 0) {
            var days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
            var hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            var minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));

            $('#countdown').text(`Ends in: ${days}d ${hours}h ${minutes}m`);
        } else {
            $('#campaignBanner').fadeOut();
            $('.luxury-navbar').addClass('no-campaign');
        }
    }

    // Initialize campaign banner
    initCampaignBanner();

    // Spin wheel functionality
    initSpinWheel();

    // Initialize advanced animations
    initAdvancedAnimations();

    // Initialize rotating words
    initRotatingWords();

    // Initialize enhanced UI elements
    initEnhancedUI();
    
    // Trigger counter animation when in viewport
    $(window).scroll(function() {
        $('.counter').each(function() {
            var elementTop = $(this).offset().top;
            var elementBottom = elementTop + $(this).outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();
            
            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                if (!$(this).hasClass('animated')) {
                    $(this).addClass('animated');
                    animateCounters();
                }
            }
        });
    });
    
    // Mobile menu close on link click
    $('.navbar-nav .nav-link').on('click', function() {
        if ($(window).width() < 992) {
            $('.navbar-collapse').collapse('hide');
        }
    });
    
    // Preloader
    $(window).on('load', function() {
        $('#preloader').fadeOut('slow', function() {
            $(this).remove();
        });
    });
    
    // Form validation and submission
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        var name = $('#name').val();
        var email = $('#email').val();
        var phone = $('#phone').val();
        var message = $('#message').val();
        
        // Basic validation
        if (name === '' || email === '' || phone === '' || message === '') {
            showAlert('Please fill in all fields.', 'error');
            return;
        }
        
        // Email validation
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showAlert('Please enter a valid email address.', 'error');
            return;
        }
        
        // Phone validation
        var phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(phone)) {
            showAlert('Please enter a valid 10-digit phone number.', 'error');
            return;
        }
        
        // If validation passes, show success message
        showAlert('Thank you for your inquiry! We will contact you soon.', 'success');
        
        // Reset form
        this.reset();
        
        // In a real application, you would send the data to a server here
        // For now, we'll just redirect to WhatsApp
        var whatsappMessage = `Hello! I'm interested in your jewellery collection.%0A%0AName: ${name}%0AEmail: ${email}%0APhone: ${phone}%0AMessage: ${message}`;
        var whatsappUrl = `https://wa.me/919876543210?text=${whatsappMessage}`;
        
        setTimeout(function() {
            window.open(whatsappUrl, '_blank');
        }, 2000);
    });
    
    // Show alert function
    function showAlert(message, type) {
        var alertClass = type === 'success' ? 'alert-success' : 'alert-danger';
        var alertHtml = `
            <div class="alert ${alertClass} alert-dismissible fade show" role="alert">
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
        
        $('#alertContainer').html(alertHtml);
        
        // Auto dismiss after 5 seconds
        setTimeout(function() {
            $('.alert').alert('close');
        }, 5000);
    }
    
    // Lazy loading for images
    $('img').each(function() {
        var $img = $(this);
        var src = $img.attr('src');
        
        if (src) {
            $img.on('load', function() {
                $(this).addClass('loaded');
            });
        }
    });
    
    // Scroll to top button
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $('#scrollToTop').fadeIn();
        } else {
            $('#scrollToTop').fadeOut();
        }
    });
    
    $('#scrollToTop').click(function() {
        $('html, body').animate({scrollTop: 0}, 800);
        return false;
    });
    
    // Collection filter functionality
    $('.filter-btn').click(function() {
        var filterValue = $(this).attr('data-filter');
        
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        
        if (filterValue === 'all') {
            $('.collection-item').fadeIn();
        } else {
            $('.collection-item').hide();
            $('.collection-item[data-category="' + filterValue + '"]').fadeIn();
        }
    });
    
    // Image gallery lightbox effect
    $('.gallery-item').click(function() {
        var imgSrc = $(this).find('img').attr('src');
        var imgAlt = $(this).find('img').attr('alt');
        
        var lightboxHtml = `
            <div class="lightbox-overlay" id="lightbox">
                <div class="lightbox-content">
                    <span class="lightbox-close">&times;</span>
                    <img src="${imgSrc}" alt="${imgAlt}" class="lightbox-image">
                    <div class="lightbox-caption">${imgAlt}</div>
                </div>
            </div>
        `;
        
        $('body').append(lightboxHtml);
        $('#lightbox').fadeIn();
        
        // Close lightbox
        $('.lightbox-close, .lightbox-overlay').click(function() {
            $('#lightbox').fadeOut(function() {
                $(this).remove();
            });
        });
    });
    
    // Store locator functionality
    function initMap() {
        // This would be implemented with Google Maps API
        // For now, we'll just show a placeholder
        console.log('Map initialization would go here');
    }
    
    // WhatsApp inquiry with product details
    $('.enquire-btn').click(function(e) {
        e.preventDefault();
        var productName = $(this).closest('.collection-card, .product-card').find('h3').text();
        var whatsappMessage = `Hello! I'm interested in the ${productName}. Could you please provide more details about pricing, availability, and specifications?`;
        var whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappUrl, '_blank');
    });

    // Enhanced collection filter with animation
    $('.filter-btn').click(function() {
        var filterValue = $(this).attr('data-filter');

        $('.filter-btn').removeClass('active');
        $(this).addClass('active');

        $('.collection-item').fadeOut(300, function() {
            if (filterValue === 'all') {
                $('.collection-item').fadeIn(300);
            } else {
                $('.collection-item[data-category="' + filterValue + '"]').fadeIn(300);
            }
        });
    });
    
    // Newsletter subscription
    $('#newsletterForm').on('submit', function(e) {
        e.preventDefault();
        var email = $('#newsletterEmail').val();
        
        if (email === '') {
            showAlert('Please enter your email address.', 'error');
            return;
        }
        
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showAlert('Please enter a valid email address.', 'error');
            return;
        }
        
        showAlert('Thank you for subscribing to our newsletter!', 'success');
        $('#newsletterEmail').val('');
    });
    
});

// Custom easing function
$.easing.easeInOutExpo = function (x, t, b, c, d) {
    if (t == 0) return b;
    if (t == d) return b + c;
    if ((t /= d / 2) < 1) return c / 2 * Math.pow(2, 10 * (t - 1)) + b;
    return c / 2 * (-Math.pow(2, -10 * --t) + 2) + b;
};

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with fade-in class
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Global functions
function closeCampaign() {
    $('#campaignBanner').slideUp(300);
    $('.luxury-navbar').addClass('no-campaign');
    localStorage.setItem('campaignClosed', 'true');
}

function viewCollection(category) {
    window.location.href = `collections.html#${category}`;
}

// Spin wheel functionality
function initSpinWheel() {
    let hasSpun = false;

    $('#spinButton').click(function() {
        if (hasSpun) return;

        hasSpun = true;
        $(this).prop('disabled', true).html('<i class="fas fa-spinner fa-spin"></i> Spinning...');

        // Random rotation between 1440 and 2160 degrees (4-6 full rotations)
        const randomRotation = Math.floor(Math.random() * 720) + 1440;

        // Calculate which section it lands on
        const normalizedRotation = randomRotation % 360;
        const sectionIndex = Math.floor(normalizedRotation / 60);

        const prizes = [
            '5% Off on Your Next Purchase',
            'Free Silver Coin with Purchase',
            '10% Off on Gold Jewelry',
            'Free Ring Cleaning Service',
            '15% Off on Diamond Collection',
            'Free Jewelry Consultation'
        ];

        // Spin the wheel
        $('#spinWheel').css('transform', `rotate(${randomRotation}deg)`);

        // Show result after animation
        setTimeout(() => {
            const prize = prizes[sectionIndex];
            $('#prizeText').text(`You won: ${prize}!`);
            $('#spinResult').fadeIn();

            // Update WhatsApp link with prize info
            const whatsappText = `Hello! I just won "${prize}" from your spin wheel. I'd like to claim this offer.`;
            $('#spinResult .btn-luxury').attr('href', `https://wa.me/919876543210?text=${encodeURIComponent(whatsappText)}`);
        }, 3000);
    });

    // Reset when modal is closed
    $('#spinWheelModal').on('hidden.bs.modal', function() {
        setTimeout(() => {
            hasSpun = false;
            $('#spinButton').prop('disabled', false).html('<i class="fas fa-sync-alt"></i> Spin Now!');
            $('#spinResult').hide();
            $('#spinWheel').css('transform', 'rotate(0deg)');
        }, 500);
    });
}

// Advanced Animations
function initAdvancedAnimations() {
    // Magnetic hover effect for buttons
    $('.magnetic-hover').on('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        $(this).css('transform', `translate(${x * 0.1}px, ${y * 0.1}px) scale(1.05)`);
    });

    $('.magnetic-hover').on('mouseleave', function() {
        $(this).css('transform', 'translate(0px, 0px) scale(1)');
    });

    // Parallax effect for hero elements
    $(window).scroll(function() {
        const scrolled = $(window).scrollTop();
        const parallaxElements = $('.hero-content');
        const speed = 0.5;

        parallaxElements.css('transform', `translateY(${scrolled * speed}px)`);
    });

    // Interactive sparkle effect on hover
    $('.sparkle-effect').on('mouseenter', function() {
        createSparkles(this);
    });

    function createSparkles(element) {
        for (let i = 0; i < 5; i++) {
            const sparkle = $('<div class="sparkle-particle">✨</div>');
            const rect = element.getBoundingClientRect();

            sparkle.css({
                position: 'absolute',
                left: Math.random() * rect.width + 'px',
                top: Math.random() * rect.height + 'px',
                fontSize: '1rem',
                pointerEvents: 'none',
                zIndex: 1000,
                animation: 'sparkleFloat 1s ease-out forwards'
            });

            $(element).append(sparkle);

            setTimeout(() => sparkle.remove(), 1000);
        }
    }

    // Smooth reveal animations
    const revealElements = $('.fade-in-up, .bounce-in');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, { threshold: 0.1 });

    revealElements.each(function() {
        revealObserver.observe(this);
        this.style.animationPlayState = 'paused';
    });
}

// Rotating Words Animation
function initRotatingWords() {
    const words = $('.rotating-words .word');
    let currentIndex = 0;

    function rotateWords() {
        words.removeClass('active');
        words.eq(currentIndex).addClass('active');
        currentIndex = (currentIndex + 1) % words.length;
    }

    // Start rotation
    setInterval(rotateWords, 2000);
}

// Enhanced Filter Functionality
function initEnhancedFilters() {
    $('.filter-tab').click(function() {
        const filter = $(this).data('filter');

        // Update active state
        $('.filter-tab').removeClass('active');
        $(this).addClass('active');

        // Animate filter change
        $('.collection-item').fadeOut(300, function() {
            if (filter === 'all') {
                $('.collection-item').fadeIn(300);
            } else {
                $(`.collection-item[data-category="${filter}"]`).fadeIn(300);
            }
        });

        // Add ripple effect
        const ripple = $('<div class="ripple-effect"></div>');
        $(this).append(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
}

// Typewriter Effect
function initTypewriterEffect() {
    const typewriterElements = $('.typewriter-effect');

    typewriterElements.each(function() {
        const text = $(this).text();
        $(this).text('');

        let i = 0;
        const typeInterval = setInterval(() => {
            $(this).text(text.slice(0, i));
            i++;

            if (i > text.length) {
                clearInterval(typeInterval);
                // Remove cursor after typing is complete
                setTimeout(() => {
                    $(this).css('border-right', 'none');
                }, 1000);
            }
        }, 100);
    });
}

// 3D Tilt Effect for Cards
function init3DTiltEffect() {
    $('.luxury-card').on('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        $(this).css('transform', `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`);
    });

    $('.luxury-card').on('mouseleave', function() {
        $(this).css('transform', 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
    });
}

// Enhanced UI Elements
function initEnhancedUI() {
    // Progress bar
    updateProgressBar();
    $(window).scroll(updateProgressBar);

    // Back to top button
    $(window).scroll(function() {
        if ($(window).scrollTop() > 300) {
            $('#backToTop').addClass('visible');
        } else {
            $('#backToTop').removeClass('visible');
        }
    });

    // Smooth scroll for internal links
    $('a[href^="#"]').click(function(e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 100
            }, 1000, 'easeInOutExpo');
        }
    });

    // Initialize typewriter effect
    setTimeout(initTypewriterEffect, 1000);

    // Initialize 3D tilt effect
    init3DTiltEffect();

    // Initialize enhanced filters
    initEnhancedFilters();
}

function updateProgressBar() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById('progressBar').style.width = scrolled + '%';
}

// Floating Menu Functions
function toggleFloatingMenu() {
    const menu = document.getElementById('floatingMenu');
    menu.classList.toggle('active');
}

function scrollToTop() {
    $('html, body').animate({
        scrollTop: 0
    }, 1000, 'easeInOutExpo');
}

// Close floating menu when clicking outside
$(document).click(function(e) {
    if (!$(e.target).closest('.floating-menu').length) {
        $('#floatingMenu').removeClass('active');
    }
});

// Keyboard shortcuts
$(document).keydown(function(e) {
    // ESC to close floating menu
    if (e.keyCode === 27) {
        $('#floatingMenu').removeClass('active');
    }

    // Ctrl + Home to scroll to top
    if (e.ctrlKey && e.keyCode === 36) {
        e.preventDefault();
        scrollToTop();
    }
});

// Export functions for global access
window.closeCampaign = closeCampaign;
window.viewCollection = viewCollection;
window.initAdvancedAnimations = initAdvancedAnimations;
window.initRotatingWords = initRotatingWords;
window.toggleFloatingMenu = toggleFloatingMenu;
window.scrollToTop = scrollToTop;
