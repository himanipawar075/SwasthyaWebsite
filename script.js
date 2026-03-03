// Custom JavaScript for Swasthya Hospital

$(document).ready(function() {
    // Preloader
    $('#preloader').fadeOut(500, function() {
        $(this).remove();
    });

    // Scroll to Top
    $(window).scroll(function() {
        if ($(this).scrollTop() > 100) {
            $('.scrollUp').fadeIn();
        } else {
            $('.scrollUp').fadeOut();
        }
    });

    $('.scrollUp').click(function(e) {
        e.preventDefault();
        $('html, body').animate({scrollTop: 0}, 800);
        return false;
    });

    // Smooth scrolling for navigation links
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 70
            }, 1000);
        }
    });

    // Counter Animation
    function animateCounter() {
        $('.counter').each(function() {
            var $this = $(this),
                countTo = $this.attr('data-num');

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

    // Trigger counter animation when stats section is in view
    var statsSection = $('.bg-primary.text-white.text-center');
    var statsTriggered = false;

    $(window).scroll(function() {
        var scrollTop = $(window).scrollTop();
        var elementOffset = statsSection.offset().top;
        var distance = (elementOffset - scrollTop);

        if (distance < $(window).height() - 100 && !statsTriggered) {
            animateCounter();
            statsTriggered = true;
        }
    });

    // Navbar collapse on mobile
    $('.navbar-toggler').click(function() {
        $('.navbar-collapse').toggleClass('show');
    });

    // Close navbar when clicking outside
    $(document).click(function(event) {
        var clickover = $(event.target);
        var _opened = $(".navbar-collapse").hasClass("show");
        if (_opened === true && !clickover.hasClass("navbar-toggler") && !clickover.closest('.navbar-collapse').length) {
            $(".navbar-collapse").removeClass('show');
        }
    });

    // Search form (basic functionality)
    $('.header-search-dark input').on('focus', function() {
        $(this).parent().addClass('active');
    }).on('blur', function() {
        $(this).parent().removeClass('active');
    });

    // Newsletter signup (basic alert)
    $('.newsletter-form button').click(function(e) {
        e.preventDefault();
        var email = $(this).siblings('input').val();
        if (email) {
            alert('Thank you for subscribing! We will keep you updated.');
            $(this).siblings('input').val('');
        } else {
            alert('Please enter a valid email address.');
        }
    });

    // Appointment button scroll to contact (assuming contact section exists)
    $('.action-items-primary-btn').click(function(e) {
        e.preventDefault();
        // Assuming there's a contact section, scroll to it
        $('html, body').animate({
            scrollTop: $('#contact').offset().top - 70
        }, 1000);
    });

    // WOW.js equivalent for animations (basic fade in)
    $('.service-box-layout1, .about-box-layout8, .team-box-layout1').css('opacity', '0');

    $(window).scroll(function() {
        $('.service-box-layout1, .about-box-layout8, .team-box-layout1').each(function() {
            var elementTop = $(this).offset().top;
            var elementBottom = elementTop + $(this).outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();

            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).animate({opacity: 1}, 1000);
            }
        });
    });

    // Initialize carousels (Bootstrap handles this, but ensure)
    var carousel = new bootstrap.Carousel(document.querySelector('#carouselExampleIndicators'), {
        interval: 5000,
        wrap: true
    });

    var testimonialCarousel = new bootstrap.Carousel(document.querySelector('#testimonialCarousel'), {
        interval: 5000,
        wrap: true
    });

    // Facebook and YouTube links (already in HTML, but ensure they open in new tab)
    $('a[href*="facebook.com"], a[href*="youtube.com"]').attr('target', '_blank');

    // Lazy load images (basic implementation)
    $('img[data-src]').each(function() {
        var $img = $(this);
        $img.attr('src', $img.attr('data-src'));
        $img.removeAttr('data-src');
    });

    // Emergency call button (mobile friendly)
    if ($(window).width() < 768) {
        $('.call-to-action-box-layout1 h2').css('font-size', '1.2rem');
    }

    // Accessibility: Keyboard navigation for dropdowns
    $('.dropdown-toggle').keydown(function(e) {
        if (e.keyCode === 13 || e.keyCode === 32) { // Enter or Space
            $(this).dropdown('toggle');
        }
    });

    // Print friendly styles
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        $('*').css('animation-duration', '0.01ms !important');
        $('*').css('animation-iteration-count', '1 !important');
        $('*').css('transition-duration', '0.01ms !important');
    }
});

// Parallax effect for background images (basic)
$(window).scroll(function() {
    var scrolled = $(window).scrollTop();
    $('.parallaxie').css('background-position', 'center ' + (scrolled * 0.5) + 'px');
});

// Error handling for images
$('img').on('error', function() {
    $(this).attr('src', 'img/placeholder.jpg'); // Assuming a placeholder image exists
});

// Console log for debugging (remove in production)
console.log('Swasthya Hospital website loaded successfully!');
