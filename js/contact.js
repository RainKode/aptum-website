// ===========================
// Contact Form Handling
// ===========================

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

// ===========================
// Typing Animation for Textarea Placeholder
// ===========================
const messageTextarea = document.getElementById('message');
if (messageTextarea) {
    const placeholderText = "We are looking for a partner to manage an initial order of 50,000 units of men's polo shirts.";
    let charIndex = 0;
    let isTypingComplete = false;
    const cursor = "│"; // Blinking cursor character
    
    // Clear initial placeholder and add typing class
    messageTextarea.placeholder = "";
    messageTextarea.classList.add('typing');
    
    function typeCharacter() {
        if (charIndex < placeholderText.length) {
            messageTextarea.placeholder = placeholderText.substring(0, charIndex + 1) + cursor;
            charIndex++;
            setTimeout(typeCharacter, 50); // Typing speed: 50ms per character
        } else {
            // Remove cursor when typing is complete
            messageTextarea.placeholder = placeholderText;
            isTypingComplete = true;
            messageTextarea.classList.remove('typing');
        }
    }
    
    // Start typing animation when page loads
    setTimeout(typeCharacter, 500); // Delay before starting (500ms)
    
    // Stop animation if user focuses on textarea
    messageTextarea.addEventListener('focus', function() {
        if (!isTypingComplete) {
            charIndex = placeholderText.length;
            messageTextarea.placeholder = placeholderText;
            isTypingComplete = true;
        }
        messageTextarea.classList.remove('typing');
    });
}

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const brandName = document.getElementById('brandName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const inquiryType = document.getElementById('inquiryType').value;
        const message = document.getElementById('message').value.trim();
        
        // Basic validation
        if (!brandName || !email || !inquiryType || !message) {
            showMessage('Please fill in all required fields.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate form submission
        // In production, replace this with actual form submission logic
        submitForm({
            brandName,
            email,
            phone,
            inquiryType,
            message
        });
    });
}

function submitForm(formData) {
    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Success response
        showMessage('Thank you for your inquiry! We will respond within 24 hours.', 'success');
        contactForm.reset();
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Log form data (for development)
        console.log('Form submitted:', formData);
        
        // In production, you would send this data to your backend:
        /*
        fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(data => {
            showMessage('Thank you for your inquiry! We will respond within 24 hours.', 'success');
            contactForm.reset();
        })
        .catch(error => {
            showMessage('Sorry, there was an error sending your message. Please try again.', 'error');
        })
        .finally(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
        */
    }, 1500);
}

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    
    // Scroll to message
    formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Auto-hide success message after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
}

// ===========================
// Form Field Animations
// ===========================
const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        gsap.to(this, {
            scale: 1.02,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    input.addEventListener('blur', function() {
        gsap.to(this, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// ===========================
// Info Cards Animation
// ===========================
gsap.utils.toArray('.info-card').forEach((card, index) => {
    gsap.from(card, {
        opacity: 0,
        x: 50,
        duration: 0.8,
        delay: index * 0.15,
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'bottom 20%',
            toggleActions: 'play none none none'
        }
    });
});

// ===========================
// Map Section Animation
// ===========================
gsap.from('.map-wrapper', {
    opacity: 0,
    y: 50,
    duration: 1,
    scrollTrigger: {
        trigger: '.map-section',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none none'
    }
});
