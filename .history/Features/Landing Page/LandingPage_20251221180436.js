// Sample game data
const featuredGames = [
    { id: 1, title: "Pixel Adventure", price: "$14.99", discount: "-20%", icon: "🎮" },
    { id: 2, title: "Cyber Quest", price: "$19.99", discount: "-30%", icon: "🕹️" },
    { id: 3, title: "Fantasy World", price: "$24.99", discount: "-15%", icon: "⚔️" },
    { id: 4, title: "Space Odyssey", price: "$29.99", discount: "-25%", icon: "🚀" },
    { id: 5, title: "Mystery Manor", price: "$12.99", discount: "-10%", icon: "🏰" },
];

const trendingGames = [
    { id: 6, title: "Neon Runner", price: "$9.99", discount: "-40%", icon: "🏃" },
    { id: 7, title: "Dragon's Lair", price: "$34.99", discount: "-20%", icon: "🐉" },
    { id: 8, title: "Puzzle Master", price: "$7.99", discount: "-50%", icon: "🧩" },
    { id: 9, title: "Battle Royale X", price: "$0.00", discount: "FREE", icon: "🎯" },
    { id: 10, title: "Retro Arcade", price: "$4.99", discount: "-60%", icon: "👾" },
    { id: 11, title: "Kingdom Builder", price: "$19.99", discount: "-35%", icon: "👑" },
];

// Function to create game card HTML
function createGameCard(game) {
    return `
        <div class="game-card" data-game-id="${game.id}">
            <div class="game-image">${game.icon}</div>
            <div class="game-info">
                <h3 class="game-title">${game.title}</h3>
                <div class="game-price">
                    <span class="price">${game.price}</span>
                    <span class="discount">${game.discount}</span>
                </div>
            </div>
        </div>
    `;
}

// Load featured games
function loadFeaturedGames() {
    const container = document.getElementById('featuredGames');
    if (container) {
        container.innerHTML = featuredGames.map(game => createGameCard(game)).join('');
    }
}

// Load trending games
function loadTrendingGames() {
    const container = document.getElementById('trendingGames');
    if (container) {
        container.innerHTML = trendingGames.map(game => createGameCard(game)).join('');
    }
}

// Add click event listeners to game cards
function initGameCardListeners() {
    const gameCards = document.querySelectorAll('.game-card');
    gameCards.forEach(card => {
        card.addEventListener('click', function() {
            const gameId = this.getAttribute('data-game-id');
            console.log(`Game ${gameId} clicked`);
            // Navigate to game details page (implement later)
            // window.location.href = `game-details.html?id=${gameId}`;
        });
    });
}

// Add click event listeners to category cards
function initCategoryListeners() {
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const categoryName = this.querySelector('.category-name').textContent;
            console.log(`Category ${categoryName} clicked`);
            // Navigate to category page (implement later)
            // window.location.href = `../Store/store.html?category=${categoryName}`;
        });
    });
}

// Smooth scroll for carousel
function initCarouselScroll() {
    const carousel = document.querySelector('.games-carousel');
    if (carousel) {
        let isDown = false;
        let startX;
        let scrollLeft;

        carousel.addEventListener('mousedown', (e) => {
            isDown = true;
            carousel.style.cursor = 'grabbing';
            startX = e.pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
        });

        carousel.addEventListener('mouseleave', () => {
            isDown = false;
            carousel.style.cursor = 'grab';
        });

        carousel.addEventListener('mouseup', () => {
            isDown = false;
            carousel.style.cursor = 'grab';
        });

        carousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2;
            carousel.scrollLeft = scrollLeft - walk;
        });
    }
}

// Initialize search functionality
function initSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');

    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', function() {
            const query = searchInput.value.trim();
            if (query) {
                console.log(`Searching for: ${query}`);
                // Implement search functionality
                // window.location.href = `../Store/store.html?search=${encodeURIComponent(query)}`;
            }
        });

        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });
    }
}

// Add active state to navigation
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const currentPage = window.location.pathname;

    navItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        if (link) {
            link.addEventListener('click', function(e) {
                // Remove active class from all items
                navItems.forEach(nav => nav.classList.remove('active'));
                // Add active class to clicked item
                item.classList.add('active');
            });
        }
    });
}

// Hero section button handlers
function initHeroButtons() {
    const exploreBtn = document.querySelector('.btn-primary');
    const browseBtn = document.querySelector('.btn-secondary');

    if (exploreBtn) {
        exploreBtn.addEventListener('click', function() {
            console.log('Navigating to Store...');
            // window.location.href = '../Store/store.html';
        });
    }

    if (browseBtn) {
        browseBtn.addEventListener('click', function() {
            console.log('Browsing games...');
            // Scroll to games section
            const gamesSection = document.querySelector('.featured-section');
            if (gamesSection) {
                gamesSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

// Add notification indicator (example)
function initNotifications() {
    const notificationBtn = document.querySelector('.header-actions .btn-icon:first-child');
    if (notificationBtn) {
        // Add a notification badge
        const badge = document.createElement('span');
        badge.style.cssText = `
            position: absolute;
            top: 8px;
            right: 8px;
            width: 8px;
            height: 8px;
            background-color: #e74c3c;
            border-radius: 50%;
        `;
        notificationBtn.style.position = 'relative';
        // notificationBtn.appendChild(badge);

        notificationBtn.addEventListener('click', function() {
            console.log('Opening notifications...');
            // Implement notifications panel
        });
    }
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Indie Game Hub - Landing Page Loaded');
    
    // Load content
    loadFeaturedGames();
    loadTrendingGames();
    
    // Initialize event listeners
    initGameCardListeners();
    initCategoryListeners();
    initCarouselScroll();
    initSearch();
    initNavigation();
    initHeroButtons();
    initNotifications();

    // Add fade-in animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// Handle window resize
window.addEventListener('resize', function() {
    // Re-initialize any size-dependent features if needed
});

// Handle page visibility changes
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        console.log('Page hidden');
    } else {
        console.log('Page visible');
        // Refresh data if needed
    }
});