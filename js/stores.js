// ===== STORES PAGE JAVASCRIPT =====

// Store locations data
const storeLocations = {
    raipur: {
        name: 'Raipur - Main Store',
        address: 'Civil Lines, Raipur, Chhattisgarh 492001',
        phone: '+91 98765 43210',
        email: 'raipur@ssjjewellers.com',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.4267!2d81.6296!3d21.2514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDE1JzA1LjAiTiA4McKwMzUnNDYuNiJF!5e0!3m2!1sen!2sin!4v1234567890'
    },
    mumbai: {
        name: 'Mumbai Store',
        address: 'Zaveri Bazaar, Mumbai, Maharashtra 400002',
        phone: '+91 98765 43211',
        email: 'mumbai@ssjjewellers.com',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.8267!2d72.8311!3d18.9647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDU3JzUzLjAiTiA3MsKwNDknNTIuNiJF!5e0!3m2!1sen!2sin!4v1234567891'
    },
    bilaspur: {
        name: 'Bilaspur Store',
        address: 'Sadar Bazaar, Bilaspur, Chhattisgarh 495001',
        phone: '+91 98765 43212',
        email: 'bilaspur@ssjjewellers.com',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.2267!2d82.1396!3d22.0814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDA0JzUzLjAiTiA4MsKwMDgnMjIuNiJF!5e0!3m2!1sen!2sin!4v1234567892'
    },
    durg: {
        name: 'Durg Store',
        address: 'Purani Basti, Durg, Chhattisgarh 491001',
        phone: '+91 98765 43213',
        email: 'durg@ssjjewellers.com',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3728.4267!2d81.2896!3d21.1914!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDExJzI5LjAiTiA4McKwMTcnMjIuNiJF!5e0!3m2!1sen!2sin!4v1234567893'
    },
    korba: {
        name: 'Korba Store',
        address: 'Transport Nagar, Korba, Chhattisgarh 495677',
        phone: '+91 98765 43214',
        email: 'korba@ssjjewellers.com',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3648.4267!2d82.6896!3d22.3514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDIxJzA1LjAiTiA4MsKwNDEnMjIuNiJF!5e0!3m2!1sen!2sin!4v1234567894'
    },
    bhilai: {
        name: 'Bhilai Store',
        address: 'Supela, Bhilai, Chhattisgarh 490023',
        phone: '+91 98765 43215',
        email: 'bhilai@ssjjewellers.com',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3738.4267!2d81.3896!3d21.2114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDEyJzQxLjAiTiA4McKwMjMnMjIuNiJF!5e0!3m2!1sen!2sin!4v1234567895'
    }
};

$(document).ready(function() {
    
    // Initialize store hours indicators
    updateStoreHours();
    
    // Update store hours every minute
    setInterval(updateStoreHours, 60000);
    
    // Store card hover effects
    $('.store-card').hover(
        function() {
            $(this).find('.store-header').addClass('animate-header');
        },
        function() {
            $(this).find('.store-header').removeClass('animate-header');
        }
    );
    
    // Smooth scroll to map when "View Map" is clicked
    $('.btn-outline-luxury').click(function() {
        $('html, body').animate({
            scrollTop: $('.map-section').offset().top - 100
        }, 800);
    });
    
    // Store location filter (if implemented)
    $('.location-btn').click(function() {
        $('.location-btn').removeClass('active');
        $(this).addClass('active');
        
        var location = $(this).data('location');
        filterStoresByLocation(location);
    });
    
    // WhatsApp integration with store-specific messages
    $('.store-card .btn-luxury').click(function(e) {
        e.preventDefault();
        
        var storeName = $(this).closest('.store-card').find('h3').text();
        var whatsappMessage = `Hello! I'm interested in visiting your ${storeName}. Could you please provide more details about your services and current collections?`;
        var whatsappUrl = $(this).attr('href') + encodeURIComponent(whatsappMessage);
        
        window.open(whatsappUrl, '_blank');
    });
    
    // Store gallery lightbox
    $('.gallery-item').click(function() {
        var imgSrc = $(this).find('img').attr('src');
        var imgAlt = $(this).find('img').attr('alt');
        
        showLightbox(imgSrc, imgAlt);
    });
    
    // Get directions functionality
    $('.get-directions').click(function() {
        var storeLocation = $(this).data('location');
        var address = encodeURIComponent(storeLocations[storeLocation].address);
        var directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${address}`;
        
        window.open(directionsUrl, '_blank');
    });
    
    // Store search functionality
    $('#storeSearch').on('input', function() {
        var searchTerm = $(this).val().toLowerCase();
        
        $('.store-card').each(function() {
            var storeName = $(this).find('h3').text().toLowerCase();
            var storeAddress = $(this).find('.store-info p').first().text().toLowerCase();
            
            if (storeName.includes(searchTerm) || storeAddress.includes(searchTerm)) {
                $(this).closest('.col-lg-6').show();
            } else {
                $(this).closest('.col-lg-6').hide();
            }
        });
    });
    
});

// Function to show specific store location on map
function showMap(storeKey) {
    if (storeLocations[storeKey]) {
        var mapFrame = document.getElementById('storeMap');
        mapFrame.src = storeLocations[storeKey].mapUrl;
        
        // Scroll to map section
        $('html, body').animate({
            scrollTop: $('.map-section').offset().top - 100
        }, 800);
        
        // Add loading animation
        $('.map-container').addClass('loading');
        
        // Remove loading animation after map loads
        setTimeout(function() {
            $('.map-container').removeClass('loading');
        }, 2000);
    }
}

// Function to update store hours indicators
function updateStoreHours() {
    var now = new Date();
    var currentHour = now.getHours();
    var isOpen = currentHour >= 10 && currentHour < 20; // 10 AM to 8 PM
    
    $('.store-card').each(function() {
        var $card = $(this);
        var $hoursIndicator = $card.find('.hours-indicator');
        var $hoursText = $card.find('.hours-text');
        
        if (!$hoursIndicator.length) {
            // Add hours indicator if it doesn't exist
            var hoursHtml = `
                <div class="store-hours">
                    <span class="hours-indicator"></span>
                    <span class="hours-text"></span>
                </div>
            `;
            $card.find('.store-info p:contains("Mon-Sun")').append(hoursHtml);
            $hoursIndicator = $card.find('.hours-indicator');
            $hoursText = $card.find('.hours-text');
        }
        
        if (isOpen) {
            $hoursIndicator.removeClass('closed').addClass('open');
            $hoursText.removeClass('closed').addClass('open').text('Open Now');
        } else {
            $hoursIndicator.removeClass('open').addClass('closed');
            $hoursText.removeClass('open').addClass('closed').text('Closed');
        }
    });
}

// Function to filter stores by location
function filterStoresByLocation(location) {
    if (location === 'all') {
        $('.store-card').closest('.col-lg-6').show();
    } else {
        $('.store-card').closest('.col-lg-6').hide();
        $(`.store-card:contains("${location}")`).closest('.col-lg-6').show();
    }
}

// Function to show lightbox for store images
function showLightbox(imgSrc, imgAlt) {
    var lightboxHtml = `
        <div class="lightbox-overlay" id="storeLightbox">
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img src="${imgSrc}" alt="${imgAlt}" class="lightbox-image">
                <div class="lightbox-caption">${imgAlt}</div>
            </div>
        </div>
    `;
    
    $('body').append(lightboxHtml);
    $('#storeLightbox').fadeIn();
    
    // Close lightbox
    $('.lightbox-close, .lightbox-overlay').click(function() {
        $('#storeLightbox').fadeOut(function() {
            $(this).remove();
        });
    });
    
    // Close on escape key
    $(document).keyup(function(e) {
        if (e.keyCode === 27) {
            $('#storeLightbox').fadeOut(function() {
                $(this).remove();
            });
        }
    });
}

// Function to get user's location and find nearest store
function findNearestStore() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function(position) {
            var userLat = position.coords.latitude;
            var userLng = position.coords.longitude;
            
            // Calculate distances to all stores (simplified calculation)
            var nearestStore = calculateNearestStore(userLat, userLng);
            
            if (nearestStore) {
                showMap(nearestStore);
                
                // Highlight nearest store
                $('.store-card').removeClass('nearest-store');
                $(`.store-card:contains("${storeLocations[nearestStore].name}")`).addClass('nearest-store');
                
                // Show notification
                showNotification(`Your nearest store is ${storeLocations[nearestStore].name}`, 'success');
            }
        }, function(error) {
            showNotification('Unable to get your location. Please select a store manually.', 'error');
        });
    } else {
        showNotification('Geolocation is not supported by this browser.', 'error');
    }
}

// Function to calculate nearest store (simplified)
function calculateNearestStore(userLat, userLng) {
    // This is a simplified calculation
    // In a real application, you would use actual store coordinates
    var storeCoordinates = {
        raipur: { lat: 21.2514, lng: 81.6296 },
        mumbai: { lat: 18.9647, lng: 72.8311 },
        bilaspur: { lat: 22.0814, lng: 82.1396 },
        durg: { lat: 21.1914, lng: 81.2896 },
        korba: { lat: 22.3514, lng: 82.6896 },
        bhilai: { lat: 21.2114, lng: 81.3896 }
    };
    
    var minDistance = Infinity;
    var nearestStore = null;
    
    for (var store in storeCoordinates) {
        var distance = calculateDistance(
            userLat, userLng,
            storeCoordinates[store].lat, storeCoordinates[store].lng
        );
        
        if (distance < minDistance) {
            minDistance = distance;
            nearestStore = store;
        }
    }
    
    return nearestStore;
}

// Function to calculate distance between two points
function calculateDistance(lat1, lng1, lat2, lng2) {
    var R = 6371; // Radius of the Earth in kilometers
    var dLat = (lat2 - lat1) * Math.PI / 180;
    var dLng = (lng2 - lng1) * Math.PI / 180;
    var a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLng/2) * Math.sin(dLng/2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    var distance = R * c;
    return distance;
}

// Function to show notifications
function showNotification(message, type) {
    var alertClass = type === 'success' ? 'alert-success' : 'alert-danger';
    var alertHtml = `
        <div class="alert ${alertClass} alert-dismissible fade show position-fixed" 
             style="top: 100px; right: 20px; z-index: 9999; min-width: 300px;" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    $('body').append(alertHtml);
    
    // Auto dismiss after 5 seconds
    setTimeout(function() {
        $('.alert').alert('close');
    }, 5000);
}

// Function to load store reviews (if implemented)
function loadStoreReviews(storeKey) {
    // This would typically fetch reviews from an API
    // For now, we'll show a placeholder
    var reviewsHtml = `
        <div class="store-reviews">
            <h5>Customer Reviews</h5>
            <div class="review-item">
                <div class="review-stars">★★★★★</div>
                <p>"Excellent service and beautiful jewelry collection!"</p>
                <small>- Customer Review</small>
            </div>
        </div>
    `;
    
    return reviewsHtml;
}

// Export functions for global access
window.showMap = showMap;
window.findNearestStore = findNearestStore;
