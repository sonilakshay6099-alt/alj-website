// Navbar Scroll Effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Stop observing once it's visible
        }
    });
}, observerOptions);

// Select all elements with the slide-up class
document.querySelectorAll('.slide-up').forEach(element => {
    observer.observe(element);
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Offset for fixed navbar
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Modal Logic
function openJadauGallery() {
    const modal = document.getElementById('jadauModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent scrolling underneath
}

function closeJadauGallery() {
    const modal = document.getElementById('jadauModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('jadauModal');
    if (event.target === modal) {
        closeJadauGallery();
    }
}

// Fetch dynamic content on load
document.addEventListener('DOMContentLoaded', () => {
    fetch('data/content.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            // Update Text
            if(document.getElementById('hero-subtitle') && data.heroSubtitle) {
                document.getElementById('hero-subtitle').textContent = data.heroSubtitle;
            }
            if(document.getElementById('hero-title') && data.heroTitle) {
                document.getElementById('hero-title').textContent = data.heroTitle;
            }
            if(document.getElementById('hero-desc') && data.heroDesc) {
                document.getElementById('hero-desc').textContent = data.heroDesc;
            }
            
            // Update Images
            if(document.getElementById('jadau-cover') && data.jadauCover) {
                document.getElementById('jadau-cover').src = data.jadauCover.startsWith('images/') ? data.jadauCover : data.jadauCover;
            }
            if(document.getElementById('open-cover') && data.openCover) {
                document.getElementById('open-cover').src = data.openCover.startsWith('images/') ? data.openCover : data.openCover;
            }
            
            // Update Gallery
            if (data.jadauGallery && data.jadauGallery.length > 0) {
                const galleryContainer = document.querySelector('.modal-gallery');
                if (galleryContainer) {
                    galleryContainer.innerHTML = ''; // clear existing
                    data.jadauGallery.forEach((imgUrl, index) => {
                        const img = document.createElement('img');
                        img.src = imgUrl;
                        img.alt = `jadau${index+1}`;
                        galleryContainer.appendChild(img);
                    });
                }
            }
        })
        .catch(error => console.log('Could not load dynamic content:', error));
});
