// Initialize AOS (Animate On Scroll)
AOS.init({ 
  duration: 800, 
  easing: 'ease-in-out', 
  once: true, 
  offset: 50 // Trigger animations a bit sooner
});

// Function to handle smooth scrolling
function smoothScrollTo(targetId) {
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        const mainNav = document.getElementById('main-nav');
        const navHeight = mainNav ? mainNav.offsetHeight : 70; // Get nav height or use default
        const offsetTop = targetElement.offsetTop - navHeight;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Function to toggle mobile menu
function toggleMenu(navElement, toggleElement) {
  if (!navElement || !toggleElement) return;
  const isOpen = navElement.classList.contains("max-h-64"); // Use a class indicating open state
  const menuIcon = toggleElement.querySelector('#menu-icon');
  
  if (isOpen) {
    navElement.classList.remove("max-h-64", "opacity-100");
    navElement.classList.add("max-h-0", "opacity-0");
    if(menuIcon) menuIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />';
  } else {
    navElement.classList.remove("max-h-0", "opacity-0");
    navElement.classList.add("max-h-64", "opacity-100");
    if(menuIcon) menuIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />';
  }
}

// Event Listener for Smooth Scrolling Links
document.querySelectorAll('a[href^="#"], a[href^="../index.html#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    const isIndexLink = href.startsWith('../index.html#');
    const targetId = isIndexLink ? href.substring(href.indexOf('#')) : href;

    // If it's a link to the index page section from another page
    if (isIndexLink && !window.location.pathname.endsWith('index.html')) {
      // Don't prevent default, just navigate
      return; 
    } 
    // If it's a link within the same page
    else if (!isIndexLink && targetId.startsWith('#')) {
      e.preventDefault();
      smoothScrollTo(targetId);
    }
    // If it's a link on the index page to a section on the index page
    else if (isIndexLink && window.location.pathname.endsWith('index.html')) {
      e.preventDefault();
      smoothScrollTo(targetId);
    }

    // Close mobile menu if open
    const navLinks = document.getElementById("mobile-nav-links");
    const menuToggle = document.getElementById("menu-toggle"); 
    if (window.innerWidth < 768 && navLinks && navLinks.classList.contains("max-h-64")) {
        toggleMenu(navLinks, menuToggle); 
    }
  });
});


document.addEventListener("DOMContentLoaded", function() {
    const loader = document.getElementById("loading-screen");
    const overlay = document.getElementById("reveal-overlay");
    const player = document.getElementById("loader-animation");
    const mainNav = document.getElementById("main-nav");
    const menuToggle = document.getElementById("menu-toggle");
    const mobileNavLinks = document.getElementById("mobile-nav-links");
    const themeToggleButton = document.getElementById('theme-toggle');
    const themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
    const themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');
    let transitionStarted = false;

    // --- Theme Toggle Logic ---
    // Icons now represent Blue vs Maroon theme, not Light vs Dark
    const themeIconBlue = themeToggleDarkIcon;  // Reusing the old dark icon element for Blue theme
    const themeIconMaroon = themeToggleLightIcon; // Reusing the old light icon element for Maroon theme

    function updateThemeUI(theme) {
        if (theme === 'maroon') {
            document.documentElement.classList.add('theme-maroon');
            if (themeIconMaroon) themeIconMaroon.classList.remove('hidden');
            if (themeIconBlue) themeIconBlue.classList.add('hidden');
            localStorage.setItem('theme', 'maroon');
        } else { // Default to blue theme
            document.documentElement.classList.remove('theme-maroon');
            if (themeIconMaroon) themeIconMaroon.classList.add('hidden');
            if (themeIconBlue) themeIconBlue.classList.remove('hidden');
            localStorage.setItem('theme', 'blue'); // Store 'blue' explicitly
        }
    }

    // Initialize theme on load - Check localStorage first, default to 'blue'
    const initialTheme = localStorage.getItem('theme') || 'blue'; 
    updateThemeUI(initialTheme);

    // Add event listener for theme toggle button
    if (themeToggleButton) {
        themeToggleButton.addEventListener('click', () => {
            const currentThemeIsMaroon = document.documentElement.classList.contains('theme-maroon');
            updateThemeUI(currentThemeIsMaroon ? 'blue' : 'maroon');
        });
    }

    // --- Preloader Logic --- 
    const hasVisited = sessionStorage.getItem('hasVisitedBefore');

    if (!hasVisited && loader) { // Only run preloader if loader exists and it's the first visit
        sessionStorage.setItem('hasVisitedBefore', 'true'); // Set the flag for this session
        
        function revealSite() {
            if (transitionStarted) return;
            transitionStarted = true;
            
            // Start fade out of preloader elements
            loader.classList.add("opacity-0"); 
            if (overlay) {
                overlay.classList.add("opacity-0"); 
            }

            // Remove elements and add reveal class after transitions complete
            setTimeout(() => {
                 if (loader) loader.remove();
                 if (overlay) overlay.remove();
                 document.body.classList.add('site-revealed'); // Add class to trigger content animation
            }, 1000); // Match overlay transition duration
        }

        if (player) {
            player.addEventListener("complete", () => {
              setTimeout(revealSite, 300);
            });
        } else {
            setTimeout(revealSite, 1000); // Fallback if player fails
        }
        setTimeout(revealSite, 10000); // General fallback timeout (user adjusted)
        
    } else { 
        // If not first visit OR loader doesn't exist, remove preloader elements immediately and add reveal class
        if (loader) loader.remove();
        if (overlay) overlay.remove();
        document.body.classList.add('site-revealed'); // Add class immediately if no preloader
    }

    // --- Mobile Menu Toggle Listener --- 
    if (menuToggle && mobileNavLinks) {
        menuToggle.addEventListener("click", () => toggleMenu(mobileNavLinks, menuToggle));
    }

    // --- Navigation Scroll Effect --- 
    if (mainNav) {
        const navHeight = mainNav.offsetHeight;
        window.addEventListener('scroll', () => {
            if (window.scrollY > navHeight * 0.5) { 
                mainNav.classList.add('nav-scrolled');
            } else {
                mainNav.classList.remove('nav-scrolled');
            }
        });
    }
});
