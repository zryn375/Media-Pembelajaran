// Mobile Navigation Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // Close menu when clicking a link
    document.querySelectorAll(".nav-menu a").forEach(n => n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    }));
}

// Back to Top Button
const backToTopBtn = document.getElementById("backToTop");

if (backToTopBtn) {
    window.addEventListener("scroll", () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add("visible");
        } else {
            backToTopBtn.classList.remove("visible");
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// Contact Form
const contactForm = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");

if (submitBtn && contactForm) {
    submitBtn.addEventListener("click", function() {
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;
        
        if (name && email && subject && message) {
            alert(`Terima kasih ${name}! Pesan Anda telah berhasil dikirim. Kami akan membalas ke ${email} segera.`);
            contactForm.reset();
        } else {
            alert("Harap lengkapi semua field sebelum mengirim pesan.");
        }
    });
}

// Newsletter Subscription
const subscribeBtn = document.getElementById("subscribeBtn");

if (subscribeBtn) {
    subscribeBtn.addEventListener("click", function() {
        const email = document.getElementById("newsletterEmail").value;
        
        if (email) {
            alert(`Terima kasih! Email ${email} telah berhasil didaftarkan untuk menerima newsletter.`);
            document.getElementById("newsletterEmail").value = "";
        } else {
            alert("Harap masukkan alamat email Anda.");
        }
    });
}

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Only process internal links
        if (href.startsWith('#')) {
            e.preventDefault();
            
            const targetId = href;
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Set current year in footer
document.addEventListener("DOMContentLoaded", function() {
    const yearSpan = document.getElementById("currentYear");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});