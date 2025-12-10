// Contact page specific functionality
import './main';
import '../css/style.css';
import '../css/contact.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FormData {
  brandName: string;
  email: string;
  phone: string;
  inquiryType: string;
  message: string;
}

// ===========================
// Contact Form Handling
// ===========================

const contactForm = document.getElementById('contactForm') as HTMLFormElement;
const formMessage = document.getElementById('formMessage') as HTMLDivElement;

// ===========================
// Typing Animation for Textarea Placeholder
// ===========================
const messageTextarea = document.getElementById('message') as HTMLTextAreaElement;
if (messageTextarea) {
  const placeholderText =
    "We are looking for a partner to manage an initial order of 50,000 units of men's polo shirts.";
  let charIndex = 0;
  let isTypingComplete = false;
  const cursor = '│';

  messageTextarea.placeholder = '';
  messageTextarea.classList.add('typing');

  function typeCharacter(): void {
    if (charIndex < placeholderText.length) {
      messageTextarea.placeholder = placeholderText.substring(0, charIndex + 1) + cursor;
      charIndex++;
      setTimeout(typeCharacter, 50);
    } else {
      messageTextarea.placeholder = placeholderText;
      isTypingComplete = true;
      messageTextarea.classList.remove('typing');
    }
  }

  setTimeout(typeCharacter, 500);

  messageTextarea.addEventListener('focus', function () {
    if (!isTypingComplete) {
      charIndex = placeholderText.length;
      messageTextarea.placeholder = placeholderText;
      isTypingComplete = true;
    }
    messageTextarea.classList.remove('typing');
  });
}

function showMessage(message: string, type: 'success' | 'error'): void {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;

  formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  if (type === 'success') {
    setTimeout(() => {
      formMessage.style.display = 'none';
    }, 5000);
  }
}

function submitForm(formData: FormData): void {
  const submitBtn = contactForm.querySelector('button[type="submit"]') as HTMLButtonElement;
  const originalHTML = submitBtn.innerHTML;
  submitBtn.innerHTML = '<span class="text">Sending...</span>';
  submitBtn.disabled = true;

  setTimeout(() => {
    showMessage('Thank you for your inquiry! We will respond within 24 hours.', 'success');
    contactForm.reset();

    submitBtn.innerHTML = originalHTML;
    submitBtn.disabled = false;

    console.log('Form submitted:', formData);
  }, 1500);
}

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const brandName = (document.getElementById('brandName') as HTMLInputElement).value.trim();
    const email = (document.getElementById('email') as HTMLInputElement).value.trim();
    const phone = (document.getElementById('phone') as HTMLInputElement).value.trim();
    const inquiryType = (document.getElementById('inquiryType') as HTMLSelectElement).value;
    const message = (document.getElementById('message') as HTMLTextAreaElement).value.trim();

    if (!brandName || !email || !inquiryType || !message) {
      showMessage('Please fill in all required fields.', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showMessage('Please enter a valid email address.', 'error');
      return;
    }

    submitForm({
      brandName,
      email,
      phone,
      inquiryType,
      message,
    });
  });
}

// ===========================
// Form Field Animations
// ===========================
const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');

formInputs.forEach((input) => {
  input.addEventListener('focus', function (this: HTMLElement) {
    gsap.to(this, {
      scale: 1.02,
      duration: 0.3,
      ease: 'power2.out',
    });
  });

  input.addEventListener('blur', function (this: HTMLElement) {
    gsap.to(this, {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out',
    });
  });
});

// ===========================
// Info Cards Animation
// ===========================
gsap.utils.toArray<HTMLElement>('.info-card').forEach((card: HTMLElement, index: number) => {
  gsap.from(card, {
    opacity: 0,
    x: 50,
    duration: 0.8,
    delay: index * 0.15,
    scrollTrigger: {
      trigger: card,
      start: 'top 85%',
      end: 'bottom 20%',
      toggleActions: 'play none none none',
    },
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
    toggleActions: 'play none none none',
  },
});

export {};
