// Execute when the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Sticky Navigation & Scroll Highlighting ---
    const navbar = document.getElementById("navbar");
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        // Sticky Nav styling
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        // Active Link Highlighting
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Check if scroll is within section (with slight offset for nav height)
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.style.color = ""; // reset inline styles
            if (link.getAttribute("href").includes(current)) {
                // Apply active style (you can also map a CSS class here)
                link.style.color = "var(--accent-primary)";
            }
        });
    });


    // --- 2. Mobile Menu Toggle ---
    const menuBtn = document.querySelector(".menu-btn");
    const navLinksContainer = document.querySelector(".nav-links");

    menuBtn.addEventListener("click", () => {
        menuBtn.classList.toggle("open");
        navLinksContainer.classList.toggle("active");
        
        // Prevent body scrolling when menu is open
        if (navLinksContainer.classList.contains("active")) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            menuBtn.classList.remove("open");
            navLinksContainer.classList.remove("active");
            document.body.style.overflow = "";
        });
    });


    // --- 3. Intersection Observer for Fade-In Animations ---
    const faders = document.querySelectorAll(".hidden-fade");

    const appearOptions = {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add("show-fade");
            // Optional: Unobserve after animating once
            observer.unobserve(entry.target); 
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // --- 4. Smooth Scrolling for Anchor Links (Fallback/Enhancement) ---
    // CSS scroll-behavior usually handles this, but JS ensures consistent behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- 5. Contact Form Handler (Direct to Email Client) ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent standard page reload
            
            // Collect Field Data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Target Email Address
            const recipientEmail = "malhotrasudhanshu98@gmail.com";

            // Format Body text for Email Client
            const bodyContent = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
            
            // Build the mailto link
            const mailtoLink = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${bodyContent}`;
            
            // Open the mail client
            window.location.href = mailtoLink;
            
            // Optional: Alert the user or clear the form (here we clear it)
            contactForm.reset();
        });
    }

});
