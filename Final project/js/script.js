// jQuery Ready Function
$(document).ready(function() {
    console.log("jQuery is ready!");
    
    // Initialize all functions
    initNavbar();
    // initAnimations(); // ОТКЛЮЧЕНО - убрали анимации при скролле
    initGamesFilter();
    initGameModal();
    initContactForm();
    initNewsletter();
    initChatWidget();
    // initStatCounter(); // ОТКЛЮЧЕНО - убрали анимацию счетчиков
    initSearchFilter();
    initBackToTop();
});

// Navbar Scroll Effect
function initNavbar() {
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });
    
    // Smooth scroll for anchor links
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        var target = $(this.hash);
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 70
            }, 1000);
        }
    });
}

// Initialize Animations - ОТКЛЮЧЕНО (убрали анимации при прокрутке)
// function initAnimations() {
//     // Fade in elements on scroll
//     $(window).scroll(function() {
//         $('.feature-card, .game-card, .team-card').each(function() {
//             var elementTop = $(this).offset().top;
//             var elementBottom = elementTop + $(this).outerHeight();
//             var viewportTop = $(window).scrollTop();
//             var viewportBottom = viewportTop + $(window).height();
//             
//             if (elementBottom > viewportTop && elementTop < viewportBottom) {
//                 $(this).fadeIn(1000);
//             }
//         });
//     });
//     
//     // Hero image animation
//     $('.hero-image').hover(
//         function() {
//             $(this).animate({
//                 transform: 'scale(1.05)'
//             }, 300);
//         },
//         function() {
//             $(this).animate({
//                 transform: 'scale(1)'
//             }, 300);
//         }
//     );
// }

// Games Filter
function initGamesFilter() {
    $('.filter-buttons .btn').on('click', function() {
        // Update active button
        $('.filter-buttons .btn').removeClass('active');
        $(this).addClass('active');
        
        var filter = $(this).data('filter');
        
        if (filter === 'all') {
            // Show all games with fade effect
            $('.game-item').fadeOut(300, function() {
                $(this).fadeIn(300);
            });
        } else {
            // Hide all games first
            $('.game-item').fadeOut(300, function() {
                // Show only filtered games
                $('.game-item[data-category="' + filter + '"]').fadeIn(300);
            });
        }
    });
}

// Game Modal
function initGameModal() {
    $('#gameModal').on('show.bs.modal', function (event) {
        var button = $(event.relatedTarget);
        var gameName = button.data('game-name');
        var gameDesc = button.data('game-desc');
        var gameImg = button.data('game-img');
        
        var modal = $(this);
        modal.find('#modalGameName').text(gameName);
        modal.find('#modalGameDesc').text(gameDesc);
        modal.find('#modalGameImage').attr('src', gameImg);
        
        // Animate modal content
        modal.find('.modal-body').hide().fadeIn(500);
    });
}

// Contact Form Validation and Submission
function initContactForm() {
    // Character counter for message
    $('#message').on('input', function() {
        var length = $(this).val().length;
        $('#charCount').text(length + ' / 500 characters');
        
        if (length > 500) {
            $(this).addClass('is-invalid');
        } else {
            $(this).removeClass('is-invalid');
        }
    });
    
    // Form submission
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        var formData = {
            name: $('#name').val(),
            email: $('#email').val(),
            subject: $('#subject').val(),
            message: $('#message').val()
        };
        
        // Validate form
        if (!this.checkValidity()) {
            e.stopPropagation();
            $(this).addClass('was-validated');
            return;
        }
        
        // Show loading state
        var submitBtn = $(this).find('button[type="submit"]');
        var originalText = submitBtn.html();
        submitBtn.html('<span class="loading"></span> Sending...').prop('disabled', true);
        
        // Simulate form submission (replace with actual AJAX call)
        setTimeout(function() {
            // Show success message
            $('#formMessage')
                .removeClass('alert-danger')
                .addClass('alert-success')
                .html('<i class="fas fa-check-circle"></i> Your message has been sent successfully!')
                .fadeIn();
            
            // Reset form
            $('#contactForm')[0].reset();
            $('#contactForm').removeClass('was-validated');
            $('#charCount').text('0 / 500 characters');
            
            // Reset button
            submitBtn.html(originalText).prop('disabled', false);
            
            // Hide message after 5 seconds
            setTimeout(function() {
                $('#formMessage').fadeOut();
            }, 5000);
        }, 2000);
    });
    
    // Real-time email validation
    $('#email').on('blur', function() {
        var email = $(this).val();
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (email && !emailRegex.test(email)) {
            $(this).addClass('is-invalid');
        } else {
            $(this).removeClass('is-invalid');
        }
    });
}

// Newsletter Subscription
function initNewsletter() {
    $('#newsletterForm').on('submit', function(e) {
        e.preventDefault();
        
        var email = $(this).find('input[type="email"]').val();
        var submitBtn = $(this).find('button[type="submit"]');
        var originalText = submitBtn.html();
        
        // Show loading state
        submitBtn.html('<span class="loading"></span>').prop('disabled', true);
        
        // Simulate subscription (replace with actual AJAX call)
        setTimeout(function() {
            // Show success message
            alert('Thank you for subscribing! We sent a confirmation to ' + email);
            
            // Reset form
            $('#newsletterForm')[0].reset();
            
            // Reset button
            submitBtn.html(originalText).prop('disabled', false);
        }, 1500);
    });
}

// Chat Widget
function initChatWidget() {
    // Toggle chat widget
    $('#chatButton').on('click', function() {
        $('#chatWidget').fadeToggle(300);
        $(this).toggleClass('active');
    });
    
    // Close chat
    $('#closeChat').on('click', function() {
        $('#chatWidget').fadeOut(300);
        $('#chatButton').removeClass('active');
    });
    
    // Send chat message
    $('#chatForm').on('submit', function(e) {
        e.preventDefault();
        
        var message = $('#chatInput').val();
        if (message.trim() === '') return;
        
        // Add user message
        var userMessage = $('<div class="chat-message user-message">')
            .html('<p>' + message + '</p><span class="chat-time">just now</span>');
        $('#chatBody').append(userMessage);
        
        // Clear input
        $('#chatInput').val('');
        
        // Scroll to bottom
        $('#chatBody').animate({
            scrollTop: $('#chatBody')[0].scrollHeight
        }, 300);
        
        // Simulate bot response
        setTimeout(function() {
            var botMessage = $('<div class="chat-message bot-message">')
                .html('<p>Thank you for your message! Our operator will respond to you soon.</p><span class="chat-time">just now</span>');
            $('#chatBody').append(botMessage);
            
            // Scroll to bottom
            $('#chatBody').animate({
                scrollTop: $('#chatBody')[0].scrollHeight
            }, 300);
        }, 1000);
    });
}

// Statistics Counter Animation
function initStatCounter() {
    var counted = false;
    
    $(window).scroll(function() {
        var statsSection = $('.stats-section');
        if (statsSection.length) {
            var elementTop = statsSection.offset().top;
            var elementBottom = elementTop + statsSection.outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();
            
            if (elementBottom > viewportTop && elementTop < viewportBottom && !counted) {
                counted = true;
                animateStats();
            }
        }
    });
}

function animateStats() {
    $('.stat-number').each(function() {
        var $this = $(this);
        var target = parseInt($this.data('target'));
        var duration = 2000;
        var step = target / (duration / 50);
        var current = 0;
        
        var counter = setInterval(function() {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(counter);
            }
            $this.text(Math.floor(current).toLocaleString());
        }, 50);
    });
}

// Search Filter for Games
function initSearchFilter() {
    $('#searchInput').on('keyup', function() {
        var searchText = $(this).val().toLowerCase();
        
        $('.game-item').each(function() {
            var gameName = $(this).find('h5').text().toLowerCase();
            
            if (gameName.includes(searchText)) {
                $(this).fadeIn(300);
            } else {
                $(this).fadeOut(300);
            }
        });
    });
}

// Additional jQuery Effects for Practice
$(document).ready(function() {
    // Button hover effects
    $('.btn').hover(
        function() {
            $(this).addClass('shadow-lg');
        },
        function() {
            $(this).removeClass('shadow-lg');
        }
    );
    
    // Image lazy loading effect
    $('img').on('load', function() {
        $(this).addClass('loaded');
    });
    
    // Tooltip initialization
    $('[data-bs-toggle="tooltip"]').tooltip();
    
    // Popover initialization
    $('[data-bs-toggle="popover"]').popover();
    
    // Alert close animation
    $('.alert .btn-close').on('click', function() {
        $(this).closest('.alert').fadeOut(300);
    });
    
    // Accordion animation enhancement
    $('.accordion-button').on('click', function() {
        $(this).find('i').toggleClass('fa-rotate-180');
    });
    
    // Form input focus effects
    $('.form-control').focus(function() {
        $(this).parent().addClass('focused');
    }).blur(function() {
        $(this).parent().removeClass('focused');
    });
    
    // Card click animation
    $('.game-card').on('click', function(e) {
        if (!$(e.target).is('button')) {
            $(this).addClass('clicked');
            setTimeout(() => {
                $(this).removeClass('clicked');
            }, 200);
        }
    });
    
    // Parallax effect for hero section - ОТКЛЮЧЕНО
    // $(window).scroll(function() {
    //     var scrolled = $(window).scrollTop();
    //     $('.hero-section').css('transform', 'translateY(' + (scrolled * 0.5) + 'px)');
    // });
    
    // Social links animation
    $('.social-link, .social-link-lg').hover(
        function() {
            $(this).css('transform', 'rotate(360deg) scale(1.2)');
        },
        function() {
            $(this).css('transform', 'rotate(0deg) scale(1)');
        }
    );
});

// Window load event
$(window).on('load', function() {
    // Hide preloader if exists
    $('.preloader').fadeOut('slow');
    
    // Trigger initial animations - ОТКЛЮЧЕНО
    // $('.hero-content').addClass('animated');
    
    console.log('Page fully loaded!');
});

// Window resize event
$(window).on('resize', function() {
    // Responsive adjustments
    if ($(window).width() < 768) {
        $('.chat-widget').css('width', '90%');
    } else {
        $('.chat-widget').css('width', '350px');
    }
});

// Prevent form double submission
$('form').on('submit', function() {
    $(this).find('button[type="submit"]').prop('disabled', true);
    setTimeout(() => {
        $(this).find('button[type="submit"]').prop('disabled', false);
    }, 3000);
});

// Copy to clipboard functionality
function copyToClipboard(text) {
    var $temp = $('<input>');
    $('body').append($temp);
    $temp.val(text).select();
    document.execCommand('copy');
    $temp.remove();
    
    // Show notification
    showNotification('Скопировано в буфер обмена!');
}

// Show notification
function showNotification(message) {
    var notification = $('<div class="notification">')
        .text(message)
        .css({
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: '#28a745',
            color: '#fff',
            padding: '15px 20px',
            borderRadius: '5px',
            zIndex: 9999
        })
        .appendTo('body')
        .fadeIn(300);
    
    setTimeout(function() {
        notification.fadeOut(300, function() {
            $(this).remove();
        });
    }, 3000);
}

// Easter egg - Konami code
var konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
var konamiPosition = 0;

$(document).keydown(function(e) {
    if (e.keyCode === konamiCode[konamiPosition]) {
        konamiPosition++;
        if (konamiPosition === konamiCode.length) {
            activateEasterEgg();
            konamiPosition = 0;
        }
    } else {
        konamiPosition = 0;
    }
});

function activateEasterEgg() {
    $('body').css('transform', 'rotate(360deg)');
    setTimeout(function() {
        $('body').css('transform', 'rotate(0deg)');
        alert('🎮 You found the secret code! 🎮');
    }, 1000);
}

// Back to Top Button
function initBackToTop() {
    const $backToTop = $('#backToTop');
    
    // Show/hide button on scroll
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $backToTop.addClass('show');
        } else {
            $backToTop.removeClass('show');
        }
        
        // Sticky navbar effect
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });
    
    // Smooth scroll to top
    $backToTop.click(function(e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: 0
        }, 800, 'swing');
    });
}

