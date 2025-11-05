// NASA Space Explorer - Vanilla JavaScript
// Complete functionality with APOD Gallery

// ==================== Configuration ==================== //
// NASA API Configuration (currently unstable)
const NASA_API_KEY = 'DEMO_KEY'; // Replace with your own API key from https://api.nasa.gov/
const APOD_API_URL = 'https://api.nasa.gov/planetary/apod';

// Class-provided JSON feed that mirrors APOD data structure
// This is more reliable than the NASA API and includes proper CORS headers
const APOD_DATA_URL = 'data/apod-data.json'; // Local file - always works!
const APOD_CDN_URL = 'https://cdn.jsdelivr.net/gh/GCA-Classroom/apod/data.json'; // Class CDN feed

// ==================== Space Facts ==================== //
const spaceFacts = [
    "One day on Venus is longer than one year on Venus! It takes 243 Earth days to rotate once, but only 225 Earth days to orbit the Sun.",
    "There are more stars in the universe than grains of sand on all the beaches on Earth.",
    "The International Space Station travels at 17,500 miles per hour, completing one orbit of Earth every 90 minutes.",
    "Jupiter's Great Red Spot is a storm that has been raging for at least 400 years and is large enough to fit three Earths inside it.",
    "Neutron stars are so dense that a teaspoon of their material would weigh about 6 billion tons on Earth.",
    "The footprints left by astronauts on the Moon will remain there for millions of years because there's no wind to blow them away.",
    "Space is completely silent because there is no atmosphere for sound waves to travel through.",
    "The Sun is so massive that it accounts for 99.86% of the total mass of our entire solar system.",
    "It would take over 9 years to walk to the Moon at a steady pace of 3 mph.",
    "The Milky Way galaxy is on a collision course with the Andromeda galaxy, but they won't collide for another 4.5 billion years."
];

// ==================== Random Space Fact ==================== //
function displayRandomFact() {
    const factText = document.getElementById('factText');
    if (factText) {
        const randomFact = spaceFacts[Math.floor(Math.random() * spaceFacts.length)];
        factText.textContent = randomFact;
    }
}

// ==================== Navigation ==================== //
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');
const allNavLinks = document.querySelectorAll('.nav-link, .mobile-link');

// Scroll event for navbar background
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        mobileMenuBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
}

// Close mobile menu on link click
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Close mobile menu when clicking outside
mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) {
        mobileMenuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Smooth scroll for navigation links
function scrollToSection(selector) {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Add click handlers to all navigation links
allNavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const href = link.getAttribute('href');
        scrollToSection(href);
    });
});

// ==================== APOD Gallery Functionality ==================== //
// This section handles fetching and displaying 9 consecutive days of APOD data
// Flow: User selects date → Calculate 9 dates → Fetch data → Create gallery items → Display

// Format date to YYYY-MM-DD
function formatDate(date) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Get dates for 9 consecutive days
// Takes an end date and returns an array of 9 dates leading up to and including that date
function getDateRange(endDate) {
    const dates = [];
    const end = new Date(endDate);
    
    // Loop from 8 days ago to today (total of 9 days)
    for (let i = 8; i >= 0; i--) {
        const date = new Date(end);
        date.setDate(end.getDate() - i);
        dates.push(formatDate(date));
    }
    
    // Returns array with 9 dates in chronological order
    return dates;
}

// Fetch APOD data for multiple dates
// This function handles the loading state to provide user feedback
// Includes fallback from local file to CDN if needed
async function fetchAPODData(dates) {
    // Get references to the loading, error, and gallery elements
    const loadingMessage = document.getElementById('loadingMessage');
    const errorMessage = document.getElementById('errorMessage');
    const apodGallery = document.getElementById('apodGallery');
    
    // STEP 1: Show loading message while data is being fetched
    // This lets users know the app is working and data is being loaded
    loadingMessage.style.display = 'block';
    errorMessage.style.display = 'none';
    apodGallery.innerHTML = '';  // Clear any previous gallery items
    
    try {
        let response;
        let dataSource = 'local';
        
        // Try to fetch from local file first (most reliable)
        try {
            response = await fetch(APOD_DATA_URL);
            if (!response.ok) throw new Error('Local file not accessible');
        } catch (localError) {
            // If local file fails, try CDN as backup
            console.log('Local data not available, trying CDN...');
            dataSource = 'CDN';
            response = await fetch(APOD_CDN_URL);
        }
        
        // Check if the fetch was successful
        if (!response.ok) {
            throw new Error('Failed to fetch APOD data from both sources');
        }
        
        // Parse the JSON data
        const allApodData = await response.json();
        console.log(`Successfully loaded APOD data from ${dataSource}`);
        
        // Filter the data to get only the 9 dates we need
        const filteredData = allApodData.filter(apod => dates.includes(apod.date));
        
        // Sort by date to ensure correct order (oldest to newest)
        filteredData.sort((a, b) => new Date(a.date) - new Date(b.date));
        
        // STEP 2: Hide loading message after data is successfully loaded
        // Loading is complete, so we remove the loading indicator
        loadingMessage.style.display = 'none';
        
        // Check if we got any data
        if (filteredData.length === 0) {
            throw new Error('No APOD data found for the selected dates');
        }
        
        // STEP 3: Display gallery with the filtered data
        // The gallery will now appear on the page
        displayAPODGallery(filteredData);
        
        // Scroll to gallery smoothly after a short delay
        setTimeout(() => {
            apodGallery.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 300);
        
    } catch (error) {
        // Log the error to console for debugging
        console.error('Error fetching APOD data:', error);
        
        // STEP 2 (Error): Hide loading and show error message
        // If something goes wrong, remove loading and show an error
        loadingMessage.style.display = 'none';
        errorMessage.style.display = 'flex';
        document.getElementById('errorText').textContent = 
            'Failed to load APOD data. Please try again later.';
    }
}

// Create a single APOD gallery item dynamically
// This function takes APOD data and creates an HTML element with image, title, and date
// SUPPORTS BOTH IMAGES AND VIDEOS from NASA APOD API
function createAPODItem(apod) {
    // Create a new div element for the gallery item
    const item = document.createElement('div');
    item.className = 'apod-item animate-on-scroll';
    
    // STEP 1: Check if the media is a video or an image
    // API provides 'media_type' field: either 'image' or 'video'
    const isVideo = apod.media_type === 'video';
    
    // STEP 2: Create the media element (either video or image)
    let mediaHTML;
    if (isVideo) {
        // Handle VIDEO entries by creating an embedded iframe
        // Converts YouTube/Vimeo URLs to embed format
        const embedUrl = getEmbedUrl(apod.url);
        mediaHTML = `
            <div class="apod-item-image">
                <iframe src="${embedUrl}" 
                        frameborder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowfullscreen
                        loading="lazy"></iframe>
                <div class="video-badge">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                    VIDEO
                </div>
            </div>
        `;
    } else {
        // Handle IMAGE entries by creating an img element
        // Uses the URL from the API data
        // Add onerror handler to show fallback if image fails to load
        console.log('Creating image for:', apod.title, 'URL:', apod.url);
        mediaHTML = `
            <div class="apod-item-image">
                <img src="${apod.url}" 
                     alt="${apod.title}" 
                     loading="lazy"
                     onerror="this.onerror=null; this.style.background='#ff0000'; console.error('Failed to load:', this.src);"
                     onload="console.log('Image loaded successfully:', this.src);">
            </div>
        `;
    }
    
    // Build the complete gallery item HTML with image, title, and date
    // Uses template literals to insert API data dynamically
    item.innerHTML = `
        ${mediaHTML}
        <div class="apod-item-content">
            <div class="apod-item-date">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                ${apod.date}
            </div>
            <h3 class="apod-item-title">${apod.title}</h3>
            <p class="apod-item-excerpt">${truncateText(apod.explanation, 150)}</p>
        </div>
    `;
    
    // Add click event listener to open modal when gallery item is clicked
    item.addEventListener('click', () => openModal(apod));
    
    // Return the completed gallery item element
    return item;
}

// Display the APOD gallery by creating all 9 gallery items dynamically
// This function takes an array of APOD data and displays it on the page
function displayAPODGallery(apodData) {
    // Get the gallery container element from the HTML
    const gallery = document.getElementById('apodGallery');
    
    // Debug: Log the data being displayed
    console.log('Displaying APOD gallery with', apodData.length, 'items');
    console.log('First item:', apodData[0]);
    
    // Clear any existing content in the gallery
    gallery.innerHTML = '';
    
    // Loop through each APOD data object (should be 9 items)
    // For each item, create a gallery card and add it to the page
    apodData.forEach(apod => {
        // Create a gallery item with image, title, and date
        const item = createAPODItem(apod);
        
        // Add the newly created item to the gallery container
        gallery.appendChild(item);
    });
    
    // Re-observe elements for scroll animations
    observeAnimations();
}

// Truncate text to specified length
function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

// ================================
// VIDEO URL CONVERSION HELPERS
// ================================

// Convert video URLs to embeddable format
// Supports YouTube and Vimeo videos from NASA APOD
// Example: youtube.com/watch?v=abc123 → youtube.com/embed/abc123
function getEmbedUrl(url) {
    // Handle YouTube URLs - converts to embed format
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
        const videoId = extractYouTubeID(url);
        return `https://www.youtube.com/embed/${videoId}`;
    }
    // Handle Vimeo URLs - converts to player format
    if (url.includes('vimeo.com')) {
        const videoId = url.split('/').pop();
        return `https://player.vimeo.com/video/${videoId}`;
    }
    // Return original URL if not YouTube or Vimeo
    return url;
}

// Extract YouTube video ID from various URL formats
// Handles: youtu.be/ID, youtube.com/watch?v=ID, youtube.com/embed/ID, etc.
function extractYouTubeID(url) {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
}

// ==================== Modal Functionality ==================== //
// Modal opens when a gallery item is clicked
// Shows: full-size image/video, title, date, and complete explanation
// SUPPORTS BOTH IMAGES AND VIDEOS - detects media_type and displays accordingly

// Get modal elements from the HTML
const modal = document.getElementById('apodModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');

// Open modal and display APOD details
// This function is called when a user clicks on a gallery item
function openModal(apod) {
    // Get all the modal content elements
    const modalMedia = document.getElementById('modalMedia');
    const modalDate = document.getElementById('modalDate');
    const modalTitle = document.getElementById('modalTitle');
    const modalExplanation = document.getElementById('modalExplanation');
    const modalCopyright = document.getElementById('modalCopyright');
    
    // STEP 1: Check if the APOD is a video or image
    // API provides 'media_type' field: either 'image' or 'video'
    const isVideo = apod.media_type === 'video';
    
    // STEP 2: Display full-size video or image in the modal
    if (isVideo) {
        // Handle VIDEO entries - creates embedded iframe with 16:9 aspect ratio
        // Converts YouTube/Vimeo URLs to embed format using getEmbedUrl()
        const embedUrl = getEmbedUrl(apod.url);
        modalMedia.innerHTML = `
            <iframe src="${embedUrl}" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen
                    style="width: 100%; aspect-ratio: 16/9;"></iframe>
        `;
    } else {
        // Handle IMAGE entries - uses HD URL if available for better quality
        modalMedia.innerHTML = `<img src="${apod.hdurl || apod.url}" alt="${apod.title}">`;
    }
    
    // Display the date with calendar icon
    modalDate.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        ${apod.date}
    `;
    
    // Display the title
    modalTitle.textContent = apod.title;
    
    // Display the full explanation (complete description of the image)
    modalExplanation.textContent = apod.explanation;
    
    // Display copyright information if available
    modalCopyright.textContent = apod.copyright ? `© ${apod.copyright}` : '';
    
    // Show the modal by adding the 'active' class
    modal.classList.add('active');
    
    // Prevent scrolling on the page behind the modal
    document.body.style.overflow = 'hidden';
}

// Close modal and restore page scrolling
function closeModal() {
    // Remove the 'active' class to hide the modal
    modal.classList.remove('active');
    
    // Restore page scrolling
    // Restore page scrolling
    document.body.style.overflow = '';
}

// Modal close handlers - users can close the modal in multiple ways:
// 1. Click the X button
modalClose.addEventListener('click', closeModal);

// 2. Click outside the modal (on the overlay)
modalOverlay.addEventListener('click', closeModal);

// 3. Press the Escape key on keyboard
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ==================== Date Selector ==================== //
const endDateInput = document.getElementById('endDate');
const fetchBtn = document.getElementById('fetchBtn');

// Set default date to October 31, 2024 (APOD data availability)
const today = new Date('2024-10-31');
endDateInput.value = formatDate(today);
endDateInput.max = formatDate(today);

// Fetch button handler
fetchBtn.addEventListener('click', () => {
    const endDate = endDateInput.value;
    if (!endDate) {
        alert('Please select an end date');
        return;
    }
    
    const dates = getDateRange(endDate);
    fetchAPODData(dates);
});

// Allow Enter key to trigger fetch
endDateInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        fetchBtn.click();
    }
});

// Auto-load gallery on page load with last 9 days
document.addEventListener('DOMContentLoaded', () => {
    const dates = getDateRange(today);
    fetchAPODData(dates);
});

// ==================== Scroll Animations ==================== //
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with animate-on-scroll class
function observeAnimations() {
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// ==================== Mars Rover Tabs ==================== //
const tabTriggers = document.querySelectorAll('.tab-trigger');
const tabContents = document.querySelectorAll('.tab-content');

tabTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
        const tabName = trigger.getAttribute('data-tab');
        
        // Remove active class from all triggers and contents
        tabTriggers.forEach(t => t.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked trigger and corresponding content
        trigger.classList.add('active');
        const selectedContent = document.getElementById(tabName);
        if (selectedContent) {
            selectedContent.classList.add('active');
        }
    });
});

// ==================== Mars Rover Photos Data ==================== //
const marsPhotos = {
    curiosity: [
        {
            id: 1,
            img_src: 'https://images.unsplash.com/photo-1527826507412-72e447368aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJzJTIwcGxhbmV0JTIwc3VyZmFjZXxlbnwxfHx8fDE3NjIxNjg5MDh8MA&ixlib=rb-4.1.0&q=80&w=800',
            camera: 'Front Hazard Avoidance Camera',
            sol: 3897,
            earth_date: '2024-10-15'
        },
        {
            id: 2,
            img_src: 'https://images.unsplash.com/photo-1527826507412-72e447368aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJzJTIwcGxhbmV0JTIwc3VyZmFjZXxlbnwxfHx8fDE3NjIxNjg5MDh8MA&ixlib=rb-4.1.0&q=80&w=800',
            camera: 'Mast Camera',
            sol: 3896,
            earth_date: '2024-10-14'
        },
        {
            id: 3,
            img_src: 'https://images.unsplash.com/photo-1527826507412-72e447368aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJzJTIwcGxhbmV0JTIwc3VyZmFjZXxlbnwxfHx8fDE3NjIxNjg5MDh8MA&ixlib=rb-4.1.0&q=80&w=800',
            camera: 'Navigation Camera',
            sol: 3895,
            earth_date: '2024-10-13'
        },
        {
            id: 4,
            img_src: 'https://images.unsplash.com/photo-1527826507412-72e447368aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJzJTIwcGxhbmV0JTIwc3VyZmFjZXxlbnwxfHx8fDE3NjIxNjg5MDh8MA&ixlib=rb-4.1.0&q=80&w=800',
            camera: 'Chemistry Camera',
            sol: 3894,
            earth_date: '2024-10-12'
        }
    ],
    perseverance: [
        {
            id: 5,
            img_src: 'https://images.unsplash.com/photo-1527826507412-72e447368aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJzJTIwcGxhbmV0JTIwc3VyZmFjZXxlbnwxfHx8fDE3NjIxNjg5MDh8MA&ixlib=rb-4.1.0&q=80&w=800',
            camera: 'Front Left Hazard Camera',
            sol: 945,
            earth_date: '2024-10-20'
        },
        {
            id: 6,
            img_src: 'https://images.unsplash.com/photo-1527826507412-72e447368aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJzJTIwcGxhbmV0JTIwc3VyZmFjZXxlbnwxfHx8fDE3NjIxNjg5MDh8MA&ixlib=rb-4.1.0&q=80&w=800',
            camera: 'Rear Right Hazard Camera',
            sol: 944,
            earth_date: '2024-10-19'
        },
        {
            id: 7,
            img_src: 'https://images.unsplash.com/photo-1527826507412-72e447368aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJzJTIwcGxhbmV0JTIwc3VyZmFjZXxlbnwxfHx8fDE3NjIxNjg5MDh8MA&ixlib=rb-4.1.0&q=80&w=800',
            camera: 'SuperCam Remote Micro-Imager',
            sol: 943,
            earth_date: '2024-10-18'
        },
        {
            id: 8,
            img_src: 'https://images.unsplash.com/photo-1527826507412-72e447368aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJzJTIwcGxhbmV0JTIwc3VyZmFjZXxlbnwxfHx8fDE3NjIxNjg5MDh8MA&ixlib=rb-4.1.0&q=80&w=800',
            camera: 'Mastcam-Z',
            sol: 942,
            earth_date: '2024-10-17'
        }
    ]
};

// Function to create Mars photo card
function createMarsCard(photo) {
    return `
        <div class="mars-card animate-on-scroll">
            <div class="mars-card-image">
                <img src="${photo.img_src}" alt="Mars - ${photo.camera}" loading="lazy">
            </div>
            <div class="mars-card-content">
                <div class="mars-camera">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                        <circle cx="12" cy="13" r="4"></circle>
                    </svg>
                    <p>${photo.camera}</p>
                </div>
                <div class="mars-meta">
                    <span>Sol ${photo.sol}</span>
                    <span>${photo.earth_date}</span>
                </div>
            </div>
        </div>
    `;
}

// Populate Mars rover photos
function populateMarsPhotos() {
    const curiosityGrid = document.querySelector('#curiosity .mars-grid');
    const perseveranceGrid = document.querySelector('#perseverance .mars-grid');
    
    if (curiosityGrid) {
        curiosityGrid.innerHTML = marsPhotos.curiosity.map(photo => createMarsCard(photo)).join('');
    }
    
    if (perseveranceGrid) {
        perseveranceGrid.innerHTML = marsPhotos.perseverance.map(photo => createMarsCard(photo)).join('');
    }
    
    // Re-observe new elements
    observeAnimations();
}

// ==================== ISS Tracker ==================== //
let issPosition = {
    latitude: 28.5,
    longitude: -80.6
};

function updateISSPosition() {
    // Simulate ISS movement
    issPosition.latitude = (issPosition.latitude + 0.5) % 90;
    issPosition.longitude = (issPosition.longitude + 2.5) % 180;
    
    // Update display
    const latElement = document.getElementById('issLat');
    const lonElement = document.getElementById('issLon');
    
    if (latElement && lonElement) {
        latElement.textContent = `${issPosition.latitude.toFixed(2)}°`;
        lonElement.textContent = `${issPosition.longitude.toFixed(2)}°`;
    }
}

// Update ISS position every 5 seconds
setInterval(updateISSPosition, 5000);

// ==================== Active Nav Link Highlighting ==================== //
const sections = document.querySelectorAll('section[id], main[id]');
const navLinksForHighlight = document.querySelectorAll('.nav-link');

function highlightNavLink() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinksForHighlight.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// ==================== Initialize ==================== //
document.addEventListener('DOMContentLoaded', () => {
    // Set current year in footer
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    
    // Display random space fact
    displayRandomFact();
    
    // Populate Mars photos
    populateMarsPhotos();
    
    // Initialize scroll animations
    observeAnimations();
    
    // Highlight initial nav link
    highlightNavLink();
});

// ==================== Accessibility Enhancements ==================== //
// Handle keyboard navigation
document.addEventListener('keydown', (e) => {
    // Close mobile menu with Escape key
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        mobileMenuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Focus trap in mobile menu
if (mobileMenu) {
    const focusableElements = mobileMenu.querySelectorAll('a, button');
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];
    
    mobileMenu.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            }
        }
    });
}

// ==================== Console Easter Egg ==================== //
console.log('%c🚀 NASA Space Explorer', 'font-size: 20px; font-weight: bold; color: #0B3D91;');
console.log('%cExploring the universe, one line of code at a time.', 'font-size: 14px; color: #FC3D21;');
console.log('%cFeaturing APOD Gallery with 9 consecutive days of stunning imagery!', 'font-size: 12px; color: #4B9FD5;');
console.log('%cGet your free NASA API key: https://api.nasa.gov/', 'font-size: 12px; color: #FFD700;');
console.log('%cBuilt with vanilla HTML, CSS, and JavaScript', 'font-size: 11px; color: #a0a0a0;');
