// ===== LUXURY JEWELLERY WEBSITE JAVASCRIPT =====

$(document).ready(function() {
    
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });
    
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
        $('.counter').each(function() {
            var $this = $(this);
            var countTo = $this.attr('data-count');
            
            $({ countNum: $this.text() }).animate({
                countNum: countTo
            }, {
                duration: 2000,
                easing: 'linear',
                step: function() {
                    $this.text(Math.floor(this.countNum));
                },
                complete: function() {
                    $this.text(this.countNum);
                }
            });
        });
    }
    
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
