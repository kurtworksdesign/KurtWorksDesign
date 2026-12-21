
// RESPONSIVE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.classList.toggle("active", isOpen);
        
        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
            
            menuToggle.setAttribute("aria-expanded", "false");
        });

    });

}



// CONTACT FORM - EMAILJS

// INITIALIZE EMAILJS ONLY IF AVAILABLE

if (typeof emailjs !== "undefined") {

    emailjs.init({
        publicKey: "qrmw8Df2K2KbEgU4k",
    });

}

const contactForm = document.getElementById("contactForm");
const formNotice = document.getElementById("formNotice");

if (contactForm && formNotice) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // HONEYPOT SPAM PROTECTION
        const honeypot = document.getElementById("website");
        
        if (honeypot && honeypot.value.trim() !== "") {
            return;
        }
        
        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        emailjs.sendForm(
            "service_yaupnph",
            "template_xfw93jo",
            contactForm
        ).then(function () {

            formNotice.textContent =
                "Thank you! Your message has been sent successfully.";

            formNotice.style.color = "#4f8cff";

            contactForm.reset();

        }).catch(function (error) {

            console.error("EmailJS Error:", error);

            formNotice.textContent =
                "Sorry, your message could not be sent. Please try again.";

            formNotice.style.color = "#ff6b6b";

        }).finally(function () {

            submitButton.disabled = false;
            submitButton.textContent = "Send Message →";

        });

    });

}

// SCROLL REVEAL ANIMATION

document.addEventListener("DOMContentLoaded", function () {

    // Check browser support
    if (!("IntersectionObserver" in window)) {
        return;
    }

    // Respect reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const revealElements = document.querySelectorAll(
        ".section-heading, .project-card, .project-detail-card, .page-header, .about-page-content, .about-large-card, .technology-card, .approach-card, .about-card, .contact-page-grid, .contact-information, .contact-information-card, .contact-form-card"
    );

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("reveal-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(function (element) {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

});

// PAGE TRANSITION ANIMATION

document.addEventListener("DOMContentLoaded", function () {

    const pageLinks = document.querySelectorAll(
        'a[href$=".html"]'
    );

    pageLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const destination = link.getAttribute("href");

            // IGNORE NEW TAB AND MODIFIED CLICKS
            if (
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey ||
                link.target === "_blank"
            ) {
                return;
            }

            // IGNORE SAME PAGE LINKS
            if (
                destination === window.location.pathname.split("/").pop()
            ) {
                return;
            }

            event.preventDefault();

            document.body.classList.add("page-exit");

            setTimeout(function () {
                window.location.href = destination;
            }, 300);

        });

    });

});

// PROJECT IMAGE LIGHTBOX

const lightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxCounter = document.getElementById("lightboxCounter");

const projectGalleries = document.querySelectorAll(
    ".campus-phone-gallery, .event-laptop-gallery"
);

let currentGalleryImages = [];
let currentImageIndex = 0;
let lastFocusedImage = null;

if (
    lightbox &&
    lightboxImage &&
    lightboxClose &&
    lightboxPrev &&
    lightboxNext &&
    lightboxCounter
) {

    function showImage(index) {
    
        currentImageIndex =
            (index + currentGalleryImages.length) %
            currentGalleryImages.length;
    
        const image = currentGalleryImages[currentImageIndex];
    
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
    
        lightboxCounter.textContent =
            `${currentImageIndex + 1} / ${currentGalleryImages.length}`;
    }

    projectGalleries.forEach(function (gallery) {

        const images = gallery.querySelectorAll("img");

        images.forEach(function (image) {

            image.style.cursor = "zoom-in";
            image.setAttribute("tabindex", "0");
            image.setAttribute("role", "button");
            image.setAttribute("aria-label", "Open image in project gallery");

            image.addEventListener("click", function () {
                lastFocusedImage = image;

                currentGalleryImages = Array.from(
                    gallery.querySelectorAll("img")
                ).filter(function (img) {
                    return img.complete && img.naturalWidth > 0;
                });

                const clickedIndex =
                    currentGalleryImages.indexOf(image);

                if (clickedIndex === -1) return;

                showImage(clickedIndex);
                lightbox.classList.add("active");
                lightboxClose.focus();

            });
            image.addEventListener("keydown", function (event) {

                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    image.click();
                }
            
            });

        });

    });

    function closeLightbox() {
        lightbox.classList.remove("active");
    
        if (lastFocusedImage) {
            lastFocusedImage.focus();
        }
    }
    function trapLightboxFocus(event) {

        if (event.key !== "Tab") return;
    
        const focusableElements = lightbox.querySelectorAll(
            'button:not([disabled])'
        );
    
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
    
        if (event.shiftKey) {
            if (document.activeElement === firstElement) {
                event.preventDefault();
                lastElement.focus();
            }
        } else {
            if (document.activeElement === lastElement) {
                event.preventDefault();
                firstElement.focus();
            }
        }
    
    }

    lightboxClose.addEventListener("click", closeLightbox);

    lightboxPrev.addEventListener("click", function () {
        showImage(currentImageIndex - 1);
    });

    lightboxNext.addEventListener("click", function () {
        showImage(currentImageIndex + 1);
    });
    // MOBILE SWIPE NAVIGATION

    let touchStartX = 0;
    let touchStartY = 0;
    
    lightbox.addEventListener("touchstart", function (event) {
    
        touchStartX = event.changedTouches[0].screenX;
        touchStartY = event.changedTouches[0].screenY;
    
    }, { passive: true });
    
    
    lightbox.addEventListener("touchend", function (event) {
    
        const touchEndX = event.changedTouches[0].screenX;
        const touchEndY = event.changedTouches[0].screenY;
    
        const differenceX = touchEndX - touchStartX;
        const differenceY = touchEndY - touchStartY;
    
        if (
            Math.abs(differenceX) > 50 &&
            Math.abs(differenceX) > Math.abs(differenceY) * 1.2
        ) {
    
            if (differenceX < 0) {
                showImage(currentImageIndex + 1);
            } else {
                showImage(currentImageIndex - 1);
            }
    
        }
    
    }, { passive: true });

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", function (event) {

        if (!lightbox.classList.contains("active")) return;
        trapLightboxFocus(event);

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowLeft") {
            showImage(currentImageIndex - 1);
        }

        if (event.key === "ArrowRight") {
            showImage(currentImageIndex + 1);
        }

    });

}
// BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}