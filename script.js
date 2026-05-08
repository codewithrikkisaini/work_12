// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Service Card Navigation
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', function() {
        const page = this.getAttribute('data-page');
        window.location.href = `services/${page}.html`;
    });
});

// Form Submission Handler (for service pages)
function handleFormSubmit(formData) {
    fetch('/api/orders', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        alert('आपका ऑर्डर सफलतापूर्वक दर्ज हो गया! हम जल्द संपर्क करेंगे।');
        document.querySelector('form').reset();
    })
    .catch(error => {
        alert('कुछ त्रुटि हुई। कृपया पुनः प्रयास करें।');
        console.error('Error:', error);
    });
}

// Initialize form handlers on service pages
if (document.querySelector('.service-form')) {
    document.querySelector('.service-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        data.service = window.location.pathname.split('/').pop().replace('.html', '');
        handleFormSubmit(data);
    });
}