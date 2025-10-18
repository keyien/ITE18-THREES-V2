const activities = [];
for (let i = 6; i <= 12; i++) {
    activities.push(`1.${i}`);
}

const DASHBOARD_VIEW = document.getElementById('dashboard-view');
const ACTIVITY_VIEW = document.getElementById('activity-view');
const ACTIVITY_GRID = document.getElementById('activity-grid');
const ACTIVITY_TITLE = document.getElementById('activity-title');
const ACTIVITY_CONTENT = document.getElementById('activity-content');
const NAV_CONTAINER = document.getElementById('nav-container');

let currentActivityCleanup = null; // Function to clean up the current activity (e.g., stop loops)

/**
 * Generates the main dashboard grid and navigation links.
 */
function generateDashboard() {
    // 1. Generate Navigation Links
    NAV_CONTAINER.innerHTML = activities.map(num => `
        <a href="#activity-${num}" class="text-indigo-600 hover:text-indigo-800 transition duration-150">${num}</a>
    `).join('');

    // 2. Generate Grid Cards
    ACTIVITY_GRID.innerHTML = activities.map(num => `
        <div data-activity="${num}" class="activity-card bg-white p-6 rounded-xl shadow-md border border-gray-200 
             hover:shadow-lg hover:border-indigo-400 cursor-pointer transition duration-200">
            <p class="text-4xl font-extrabold text-indigo-600 mb-2">A${num}</p>
            <h4 class="text-lg font-semibold text-gray-800">Activity ${num}</h4>
            <p class="text-sm text-gray-500 mt-1">Click to view the challenge.</p>
        </div>
    `).join('');

    // 3. Attach Click Handlers
    document.querySelectorAll('.activity-card').forEach(card => {
        card.addEventListener('click', () => {
            const activityNum = card.dataset.activity;
            window.location.hash = `activity-${activityNum}`; // Update URL hash for routing
        });
    });
}

/**
 * Loads and runs the specific JavaScript module for a given activity.
 * @param {string} num - The activity number (e.g., "1.6").
 */
async function loadActivity(num) {
    // The build.js file dynamically imports the file activity_1_6.js, etc.
    const filename = `activity_${num}.js`;

    // 1. Cleanup previous activity if necessary
    if (currentActivityCleanup) {
        currentActivityCleanup();
        currentActivityCleanup = null;
    }
    
    // Clear content area
    ACTIVITY_CONTENT.innerHTML = ''; 

    ACTIVITY_TITLE.textContent = `Activity ${num}`;
    DASHBOARD_VIEW.classList.add('hidden');
    ACTIVITY_VIEW.classList.remove('hidden');

    try {
        // Dynamic import: This loads the specific JS file (e.g., ./activity_1_6.js)
        // Vercel/Vite resolves this path correctly relative to the current module location (src/)
        const module = await import(`./${filename}`);
        
        // Modules should export a default 'init' function and optionally a 'cleanup' function
        if (module.default && typeof module.default === 'function') {
            
            // Execute the initialization function, passing the content container
            const cleanupFunction = module.default(ACTIVITY_CONTENT); 
            
            // Check if the module returned a cleanup function
            if (typeof cleanupFunction === 'function') {
                currentActivityCleanup = cleanupFunction;
            } else {
                // If no cleanup function is returned, create a placeholder cleanup
                currentActivityCleanup = () => { ACTIVITY_CONTENT.innerHTML = ''; };
            }

        } else {
            ACTIVITY_CONTENT.innerHTML = `<p class="text-red-600">Error: Module 'activity_${num}' must export a default function (e.g., 'export default function init(container) { ... }').</p>`;
        }

    } catch (error) {
        console.error(`Failed to load activity ${num}:`, error);
        ACTIVITY_CONTENT.innerHTML = `
            <div class="text-center p-10 bg-red-50 rounded-lg">
                <p class="text-red-700 font-semibold mb-2">Failed to load Activity ${num}</p>
                <p class="text-sm text-red-500">
                    Check if the file <code>src/${filename}</code> exists and has a valid default export function.
                </p>
                <pre class="mt-4 text-left p-2 bg-red-100 rounded overflow-x-auto">${error.message}</pre>
            </div>
        `;
    }
}

/**
 * Handles the main routing based on the URL hash.
 */
function handleRouting() {
    const hash = window.location.hash;
    
    if (hash && hash.startsWith('#activity-')) {
        const num = hash.replace('#activity-', '');
        if (activities.includes(num)) {
            loadActivity(num);
        } else {
            // Invalid activity number
            window.location.hash = ''; 
            showDashboard();
        }
    } else {
        showDashboard();
    }
}

/**
 * Shows the dashboard view and hides the activity view.
 */
function showDashboard() {
    if (currentActivityCleanup) {
        currentActivityCleanup();
        currentActivityCleanup = null;
    }
    DASHBOARD_VIEW.classList.remove('hidden');
    ACTIVITY_VIEW.classList.add('hidden');
    ACTIVITY_TITLE.textContent = '';
    ACTIVITY_CONTENT.innerHTML = '';
}


// --- Initialization ---

// 1. Generate the initial dashboard structure
generateDashboard();

// 2. Set up the back button
document.getElementById('back-button').addEventListener('click', () => {
    window.location.hash = '';
});

// 3. Listen for hash changes (for history and direct links)
window.addEventListener('hashchange', handleRouting);

// 4. Initial route check
handleRouting();