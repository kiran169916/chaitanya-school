document.addEventListener('DOMContentLoaded', () => {
    
    // --- Sticky Header & Scroll Effects ---
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Mobile Navigation Toggle ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    const navItems = navLinks.querySelectorAll('a');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // --- Admissions Form Handling ---
    const admissionForm = document.getElementById('admissionForm');
    const successMessage = document.getElementById('successMessage');

    if (admissionForm) {
        admissionForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent actual form submission to server
            
            // In a real application, you'd send data via fetch/XHR here
            // const formData = new FormData(admissionForm);
            
            // Simulate form processing with a short delay
            const submitBtn = admissionForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Submitting...';
            submitBtn.disabled = true;

            setTimeout(() => {
                // Show success modal
                successMessage.classList.remove('hidden');
                
                // Reset form
                admissionForm.reset();
                
                // Reset button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 800);
        });
    }

    // Assign globally to be called from inlineonclick in html
    window.closeSuccessMessage = function() {
        if (successMessage) {
            successMessage.classList.add('hidden');
        }
    };
});
