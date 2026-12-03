// ==========================================
// SKIBANZY — PORTFOLIO JAVASCRIPT
// ==========================================


// ==========================================
// 1. MOBILE NAVIGATION
// ==========================================

const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.navbar');

if (toggle && menu) {

    toggle.addEventListener('click', () => {

        const isOpen = menu.classList.toggle('open');

        toggle.classList.toggle('open', isOpen);

        toggle.setAttribute('aria-expanded', isOpen);

    });


    // Close menu after selecting a navigation link

    const navbarLinks = menu.querySelectorAll('a');

    navbarLinks.forEach(link => {

        link.addEventListener('click', () => {

            menu.classList.remove('open');

            toggle.classList.remove('open');

            toggle.setAttribute('aria-expanded', 'false');

        });

    });

}



// ==========================================
// 2. ACTIVE NAVIGATION ON SCROLL
// ==========================================

const navLinks = document.querySelectorAll('.navbar a');

const sections = document.querySelectorAll('main section[id]');


function updateActiveNavigation() {

    if (!sections.length || !navLinks.length) return;

    const scrollPosition = window.scrollY;

    const viewportHeight = window.innerHeight;

    const documentHeight = document.documentElement.scrollHeight;

    let currentSection = 'home';


    // If visitor reaches the bottom of the page,
    // Contact should become active.

    if (scrollPosition + viewportHeight >= documentHeight - 30) {

        currentSection = 'contact';

    } else {

        // Find the section currently occupying the page

        const activationPoint = scrollPosition + 160;

        sections.forEach(section => {

            const sectionTop =
                section.getBoundingClientRect().top + window.scrollY;

            if (activationPoint >= sectionTop) {

                currentSection = section.id;

            }

        });

    }


    // Update navbar indicator

    navLinks.forEach(link => {

        const linkTarget = link.getAttribute('href');

        const isActive = linkTarget === `#${currentSection}`;

        link.classList.toggle('active', isActive);

    });

}


// Update indicator when scrolling

window.addEventListener('scroll', updateActiveNavigation, {
    passive: true
});


// Update when page loads

window.addEventListener('load', updateActiveNavigation);


// Update when screen size changes

window.addEventListener('resize', updateActiveNavigation);


// Run once immediately

updateActiveNavigation();



// ==========================================
// 3. BACK TO TOP
// ==========================================

// The HTML link uses href="#home".
// This additional handling ensures the page
// returns smoothly to the top.

const backToTop = document.querySelector('.back-to-top');

if (backToTop) {

    backToTop.addEventListener('click', event => {

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    });

}



// ==========================================
// 4. GRAPHIC DESIGN IMAGE COLLECTION
// ==========================================

const designs = [

    "THE CAVE OF ADULLAM MOVEMENT.png",

    "IMG_7739.png .JPG",

    "Dynamic Nov.png .JPG",

    "Fcn Nov.png .JPG",

    "Snapseed.png .jpg",

    "SHAKAN 5.png",

    "SHAKAN 2.png",

    "Eclat.png .JPG",

    "IMG_7971.png .PNG"

];



// ==========================================
// 5. GALLERY ELEMENTS
// ==========================================

const openGalleryButton =
    document.getElementById('open-gallery');

const gallery =
    document.getElementById('graphic-gallery');

const closeGalleryButton =
    document.getElementById('close-gallery');

const galleryImage =
    document.getElementById('gallery-image');

const galleryCounter =
    document.getElementById('gallery-counter');

const nextButton =
    document.getElementById('next-design');

const previousButton =
    document.getElementById('prev-design');



// ==========================================
// 6. GALLERY SETTINGS
// ==========================================

const imageFolder = "images/Graphic Design /";

let currentIndex = 0;

let transitionTimer = null;

let imageRequest = 0;



// ==========================================
// 7. DISPLAY GALLERY IMAGE
// ==========================================

function showDesign() {

    if (!galleryImage || !galleryCounter) return;

    clearTimeout(transitionTimer);

    const requestID = ++imageRequest;

    const nextSrc = imageFolder + designs[currentIndex];


    // Fade out current image

    galleryImage.classList.add('changing');


    // Wait for fade-out before loading next image

    transitionTimer = setTimeout(() => {

        const preload = new Image();


        // Only display after image has loaded

        preload.onload = () => {

            // Ignore outdated image requests

            if (requestID !== imageRequest) return;


            galleryImage.src = preload.src;

            galleryImage.alt =
                `Graphic design artwork ${currentIndex + 1}`;


            // Fade image back in

            galleryImage.classList.remove('changing');

        };


        // Handle missing image

        preload.onerror = () => {

            if (requestID !== imageRequest) return;

            galleryImage.classList.remove('changing');

            console.error(
                "Unable to load image:",
                nextSrc
            );

        };


        preload.src = nextSrc;


        // Update image counter

        galleryCounter.textContent =
            `${String(currentIndex + 1).padStart(2, '0')} — ${String(designs.length).padStart(2, '0')}`;

    }, 300);

}



// ==========================================
// 8. OPEN GALLERY
// ==========================================

if (openGalleryButton && gallery) {

    openGalleryButton.addEventListener('click', () => {

        if (gallery.open) return;

        showDesign();

        gallery.showModal();

    });

}



// ==========================================
// 9. CLOSE GALLERY
// ==========================================

if (closeGalleryButton && gallery) {

    closeGalleryButton.addEventListener('click', () => {

        gallery.close();

    });

}



// ==========================================
// 10. NEXT DESIGN
// ==========================================

if (nextButton) {

    nextButton.addEventListener('click', () => {

        currentIndex =
            (currentIndex + 1) % designs.length;

        showDesign();

    });

}



// ==========================================
// 11. PREVIOUS DESIGN
// ==========================================

if (previousButton) {

    previousButton.addEventListener('click', () => {

        currentIndex =
            (currentIndex - 1 + designs.length) % designs.length;

        showDesign();

    });

}



// ==========================================
// 12. CLOSE GALLERY BY CLICKING OUTSIDE
// ==========================================

if (gallery) {

    gallery.addEventListener('click', event => {

        if (event.target === gallery) {

            gallery.close();

        }

    });

}



// ==========================================
// 13. KEYBOARD NAVIGATION
// ==========================================

document.addEventListener('keydown', event => {

    if (!gallery || !gallery.open) return;


    // Next image

    if (event.key === 'ArrowRight') {

        currentIndex =
            (currentIndex + 1) % designs.length;

        showDesign();

    }


    // Previous image

    if (event.key === 'ArrowLeft') {

        currentIndex =
            (currentIndex - 1 + designs.length) % designs.length;

        showDesign();

    }

});



// ==========================================
// 14. DYNAMIC FOOTER YEAR
// ==========================================

const currentYear =
    document.getElementById('current-year');

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}