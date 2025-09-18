/**
 * Modern Student Dashboard JavaScript
 * Features: Mobile responsiveness, interactive elements, dynamic content updates
 */

document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

// Main dashboard initialization
function initializeDashboard() {
    setupMobileNavigation();
    setupSearchFunctionality();
    setupInteractiveElements();
    setupStatCounters();
    setupChartPlaceholders();
    setupNotifications();
    setupThemeToggle();
    setupPageNavigation();
    setupCalendar();
    setupSettingsForm();
    animateOnLoad();
}

// ===== Mobile Navigation =====
function setupMobileNavigation() {
    // Create mobile menu toggle button
    const header = document.querySelector('.header');
    const mobileToggle = document.createElement('button');
    mobileToggle.className = 'mobile-menu-toggle';
    mobileToggle.innerHTML = '☰';
    mobileToggle.setAttribute('aria-label', 'Toggle mobile menu');
    
    // Insert at the beginning of header
    header.insertBefore(mobileToggle, header.firstChild);
    
    // Create overlay for mobile sidebar
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);
    
    const sidebar = document.querySelector('.sidebar');
    
    // Toggle sidebar on mobile
    mobileToggle.addEventListener('click', function() {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
        document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
    });
    
    // Close sidebar when clicking overlay
    overlay.addEventListener('click', function() {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // Close sidebar on window resize if desktop
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            sidebar.classList.remove('open');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ===== Search Functionality =====
function setupSearchFunctionality() {
    const searchInput = document.querySelector('.search-bar input');
    const activityItems = document.querySelectorAll('.activity-item');
    const suggestionItems = document.querySelectorAll('.suggestion-item');
    
    let searchTimeout;
    
    searchInput.addEventListener('input', function(e) {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const searchTerm = e.target.value.toLowerCase().trim();
            
            // Filter activities
            activityItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                const shouldShow = text.includes(searchTerm);
                item.style.display = shouldShow ? 'flex' : 'none';
                
                if (shouldShow && searchTerm) {
                    item.style.backgroundColor = 'rgba(102, 126, 234, 0.05)';
                } else {
                    item.style.backgroundColor = '';
                }
            });
            
            // Filter suggestions
            suggestionItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                const shouldShow = text.includes(searchTerm);
                item.style.display = shouldShow ? 'flex' : 'none';
            });
            
            // Show "no results" message if needed
            showNoResultsMessage(searchTerm);
        }, 300);
    });
}

function showNoResultsMessage(searchTerm) {
    const visibleActivities = Array.from(document.querySelectorAll('.activity-item')).filter(item => 
        item.style.display !== 'none'
    );
    
    if (searchTerm && visibleActivities.length === 0) {
        // Create or update no results message
        let noResults = document.querySelector('.no-results-message');
        if (!noResults) {
            noResults = document.createElement('div');
            noResults.className = 'no-results-message';
            noResults.style.cssText = `
                padding: 2rem;
                text-align: center;
                color: #6b7280;
                font-style: italic;
            `;
            document.querySelector('.recent-activities').appendChild(noResults);
        }
        noResults.textContent = `No activities found for "${searchTerm}"`;
        noResults.style.display = 'block';
    } else {
        const noResults = document.querySelector('.no-results-message');
        if (noResults) {
            noResults.style.display = 'none';
        }
    }
}

// ===== Interactive Elements =====
function setupInteractiveElements() {
    // Sidebar navigation active state
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
        });
    });
    
    // View course buttons
    const viewButtons = document.querySelectorAll('.view-course-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add loading state
            const originalText = this.textContent;
            this.textContent = 'Loading...';
            this.disabled = true;
            
            // Simulate loading
            setTimeout(() => {
                this.textContent = originalText;
                this.disabled = false;
                showNotification('Course details opened!', 'success');
            }, 1000);
        });
    });
    
    // Profile icon click
    const profileIcon = document.querySelector('.profile-icon');
    profileIcon.addEventListener('click', function() {
        showNotification('Profile menu would open here', 'info');
    });
    
    // Chart placeholders interaction
    const chartPlaceholders = document.querySelectorAll('.chart-placeholder');
    chartPlaceholders.forEach(placeholder => {
        placeholder.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
                showNotification('Chart data loading...', 'info');
            }, 150);
        });
    });
    
    // Activities page filter
    const filterSelect = document.querySelector('.filter-select');
    if (filterSelect) {
        filterSelect.addEventListener('change', function() {
            const selectedCategory = this.value;
            const activityCards = document.querySelectorAll('.activity-card');
            
            activityCards.forEach(card => {
                const category = card.querySelector('.category').textContent.toLowerCase();
                const shouldShow = selectedCategory === 'all' || 
                                 category.includes(selectedCategory) ||
                                 (selectedCategory === 'extracurricular' && category.includes('extra-curricular'));
                
                card.style.display = shouldShow ? 'block' : 'none';
                if (shouldShow) {
                    card.style.animation = 'fadeIn 0.3s ease-in-out';
                }
            });
            
            showNotification(`Filtered by: ${selectedCategory === 'all' ? 'All Categories' : selectedCategory}`, 'info', 2000);
        });
    }
    
    // Add Activity button
    const addActivityBtn = document.querySelector('.page-actions .btn-primary');
    if (addActivityBtn && addActivityBtn.textContent === 'Add Activity') {
        addActivityBtn.addEventListener('click', function() {
            showNotification('Add Activity form would open here', 'info');
        });
    }
    
    // Reports page export button
    const exportBtn = document.querySelector('.page-actions .btn-secondary');
    if (exportBtn && exportBtn.textContent === 'Export PDF') {
        exportBtn.addEventListener('click', function() {
            this.textContent = 'Generating...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = 'Export PDF';
                this.disabled = false;
                showNotification('PDF report generated successfully!', 'success');
            }, 2000);
        });
    }
    
    // Period select for reports
    const periodSelect = document.querySelector('.period-select');
    if (periodSelect) {
        periodSelect.addEventListener('change', function() {
            const period = this.value;
            showNotification(`Showing data for: ${period.replace('_', ' ')}`, 'info', 2000);
            
            // Animate progress bars
            const progressFills = document.querySelectorAll('.progress-fill');
            progressFills.forEach(fill => {
                const width = fill.style.width;
                fill.style.width = '0%';
                setTimeout(() => {
                    fill.style.width = width;
                }, 100);
            });
        });
    }
    
    // Activity cards hover effects
    const activityCards = document.querySelectorAll('.activity-card');
    activityCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h4').textContent;
            showNotification(`Viewing details for: ${title}`, 'info', 2000);
        });
    });
    
    // Achievement cards click effects
    const achievementCards = document.querySelectorAll('.achievement-card');
    achievementCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h4').textContent;
            const isEarned = this.classList.contains('earned');
            
            if (isEarned) {
                showNotification(`Achievement: ${title} - Well done!`, 'success');
            } else {
                const progressBar = this.querySelector('.progress-fill');
                if (progressBar) {
                    const progress = progressBar.style.width;
                    showNotification(`Progress on ${title}: ${progress}`, 'info');
                }
            }
        });
    });
}

function updateMainContent(section) {
    const headerTitle = document.querySelector('#page-title');
    const sectionTitles = {
        'Overview': 'Student Activity Records',
        'Activities': 'My Activities',
        'Reports': 'Progress Reports',
        'Achievements': 'My Achievements',
        'Settings': 'Account Settings'
    };
    
    headerTitle.textContent = sectionTitles[section] || 'Student Dashboard';
}

// ===== Page Navigation System =====
function setupPageNavigation() {
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    const pageContents = document.querySelectorAll('.page-content');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetPage = this.getAttribute('data-page');
            
            // Remove active class from all nav links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Hide all page contents
            pageContents.forEach(page => {
                page.classList.remove('active');
            });
            
            // Show target page
            const targetElement = document.getElementById(`${targetPage}-page`);
            if (targetElement) {
                targetElement.classList.add('active');
                targetElement.scrollTop = 0; // Reset scroll position
            }
            
            // Update page title
            updateMainContent(this.textContent.trim());
            
            // Close mobile sidebar if open
            const sidebar = document.querySelector('.sidebar');
            const overlay = document.querySelector('.sidebar-overlay');
            if (sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
            
            // Show notification for page change
            showNotification(`Switched to ${this.textContent.trim()}`, 'info', 2000);
        });
    });
}

// ===== Calendar System =====
function setupCalendar() {
    const calendarDays = document.getElementById('calendar-days');
    const calendarMonth = document.querySelector('.calendar-month');
    const prevBtn = document.querySelector('.calendar-prev');
    const nextBtn = document.querySelector('.calendar-next');
    
    let currentDate = new Date();
    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();
    
    // Workshop data with dates
    const workshops = [
        { date: new Date(2025, 8, 22), title: 'Machine Learning Basics', time: '2:00 PM - 4:00 PM', location: 'Room 201' },
        { date: new Date(2025, 8, 25), title: 'Web Development Workshop', time: '10:00 AM - 12:00 PM', location: 'Lab 305' },
        { date: new Date(2025, 8, 28), title: 'Data Science Bootcamp', time: '9:00 AM - 5:00 PM', location: 'Main Auditorium' },
        { date: new Date(2025, 9, 2), title: 'Career Development', time: '3:00 PM - 5:00 PM', location: 'Conference Room A' },
        { date: new Date(2025, 9, 5), title: 'Research Methodology', time: '1:00 PM - 3:00 PM', location: 'Library Hall' }
    ];
    
    function renderCalendar(month, year) {
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const today = new Date();
        
        // Update month display
        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
        calendarMonth.textContent = `${monthNames[month]} ${year}`;
        
        // Clear existing days
        calendarDays.innerHTML = '';
        
        // Add empty cells for days before the first day of the month
        for (let i = 0; i < firstDay; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day empty';
            calendarDays.appendChild(emptyDay);
        }
        
        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            dayElement.textContent = day;
            
            const currentDate = new Date(year, month, day);
            
            // Check if it's today
            if (today.getDate() === day && 
                today.getMonth() === month && 
                today.getFullYear() === year) {
                dayElement.classList.add('today');
            }
            
            // Check if there's a workshop on this day
            const hasWorkshop = workshops.some(workshop => 
                workshop.date.getDate() === day &&
                workshop.date.getMonth() === month &&
                workshop.date.getFullYear() === year
            );
            
            if (hasWorkshop) {
                dayElement.classList.add('has-event');
                dayElement.title = 'Workshop scheduled';
            }
            
            // Add click event to show workshop details
            dayElement.addEventListener('click', function() {
                const workshopsOnDay = workshops.filter(workshop => 
                    workshop.date.getDate() === day &&
                    workshop.date.getMonth() === month &&
                    workshop.date.getFullYear() === year
                );
                
                if (workshopsOnDay.length > 0) {
                    showWorkshopDetails(workshopsOnDay);
                }
            });
            
            calendarDays.appendChild(dayElement);
        }
    }
    
    function showWorkshopDetails(workshops) {
        const workshopList = workshops.map(workshop => 
            `<div style="margin-bottom: 10px;">
                <strong>${workshop.title}</strong><br>
                <small>${workshop.time}</small><br>
                <small>${workshop.location}</small>
            </div>`
        ).join('');
        
        // Create modal-like notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 20px;
            border-radius: 12px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.3);
            z-index: 10001;
            max-width: 300px;
            width: 90%;
        `;
        
        notification.innerHTML = `
            <h4 style="margin: 0 0 15px 0; color: #374151;">Workshops Today</h4>
            ${workshopList}
            <button onclick="this.parentElement.remove()" 
                    style="background: #667eea; color: white; border: none; 
                           padding: 8px 16px; border-radius: 6px; cursor: pointer; 
                           margin-top: 15px; width: 100%;">Close</button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (document.body.contains(notification)) {
                notification.remove();
            }
        }, 5000);
    }
    
    // Navigation event listeners
    prevBtn.addEventListener('click', function() {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar(currentMonth, currentYear);
    });
    
    nextBtn.addEventListener('click', function() {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar(currentMonth, currentYear);
    });
    
    // Workshop item click handlers
    const workshopItems = document.querySelectorAll('.workshop-item');
    workshopItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('h4').textContent;
            const time = this.querySelector('p').textContent;
            const location = this.querySelector('.workshop-location').textContent;
            
            showNotification(`${title} - ${time} at ${location}`, 'info', 4000);
        });
    });
    
    // Initial render
    renderCalendar(currentMonth, currentYear);
}

// ===== Settings Form Handling =====
function setupSettingsForm() {
    const settingsInputs = document.querySelectorAll('.setting-input, .setting-select');
    const checkboxes = document.querySelectorAll('.settings-section input[type="checkbox"]');
    const saveButton = document.querySelector('.settings-actions .btn-primary');
    const cancelButton = document.querySelector('.settings-actions .btn-secondary');
    
    let originalValues = {};
    
    // Store original values
    settingsInputs.forEach(input => {
        originalValues[input.id || input.name] = input.value;
    });
    
    checkboxes.forEach(checkbox => {
        originalValues[checkbox.id] = checkbox.checked;
    });
    
    // Save changes
    if (saveButton) {
        saveButton.addEventListener('click', function() {
            // Simulate saving
            this.textContent = 'Saving...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = 'Save Changes';
                this.disabled = false;
                showNotification('Settings saved successfully!', 'success');
                
                // Update stored values
                settingsInputs.forEach(input => {
                    originalValues[input.id || input.name] = input.value;
                });
                checkboxes.forEach(checkbox => {
                    originalValues[checkbox.id] = checkbox.checked;
                });
            }, 1500);
        });
    }
    
    // Cancel changes
    if (cancelButton) {
        cancelButton.addEventListener('click', function() {
            // Restore original values
            settingsInputs.forEach(input => {
                input.value = originalValues[input.id || input.name] || '';
            });
            checkboxes.forEach(checkbox => {
                checkbox.checked = originalValues[checkbox.id] || false;
            });
            
            showNotification('Changes discarded', 'info');
        });
    }
    
    // Password change button
    const passwordBtn = document.querySelector('.settings-section .btn-secondary');
    if (passwordBtn && passwordBtn.textContent === 'Change Password') {
        passwordBtn.addEventListener('click', function() {
            showNotification('Password change form would open here', 'info');
        });
    }
    
    // Download data button
    const downloadBtn = Array.from(document.querySelectorAll('.settings-section .btn-secondary'))
        .find(btn => btn.textContent === 'Download My Data');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            // Simulate download
            this.textContent = 'Preparing...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = 'Download My Data';
                this.disabled = false;
                showNotification('Data export ready for download', 'success');
            }, 2000);
        });
    }
    
    // Delete account button
    const deleteBtn = document.querySelector('.settings-section .btn-danger');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
                showNotification('Account deletion process would start here', 'error');
            }
        });
    }
}

// ===== Animated Stat Counters =====
function setupStatCounters() {
    const statValues = document.querySelectorAll('.stat-value');
    
    const animateCounter = (element, target) => {
        const duration = 2000; // 2 seconds
        const start = 0;
        const increment = target / (duration / 16); // 60fps
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Format number based on content
            if (element.textContent.includes('.')) {
                element.textContent = current.toFixed(1);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    };
    
    // Set up intersection observer for animation on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.hasAttribute('data-animated')) {
                const target = parseFloat(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                entry.target.setAttribute('data-animated', 'true');
            }
        });
    });
    
    // Store original values and observe
    statValues.forEach(stat => {
        const originalValue = stat.textContent;
        stat.setAttribute('data-target', originalValue);
        stat.textContent = '0';
        observer.observe(stat);
    });
}

// ===== Chart Placeholders Enhancement =====
function setupChartPlaceholders() {
    const chartContainers = document.querySelectorAll('.chart-placeholder');
    
    chartContainers.forEach((container, index) => {
        // Add loading animation
        container.innerHTML = `
            <div class="chart-loading">
                <div class="loading-spinner"></div>
                <p>${container.textContent}</p>
                <small>Click to simulate data loading</small>
            </div>
        `;
        
        // Add CSS for loading spinner
        const style = document.createElement('style');
        style.textContent = `
            .chart-loading {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 1rem;
            }
            
            .loading-spinner {
                width: 32px;
                height: 32px;
                border: 3px solid rgba(102, 126, 234, 0.3);
                border-top: 3px solid #667eea;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            }
            
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    });
}

// ===== Notification System =====
function setupNotifications() {
    // Create notification container
    const notificationContainer = document.createElement('div');
    notificationContainer.className = 'notification-container';
    notificationContainer.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        display: flex;
        flex-direction: column;
        gap: 10px;
    `;
    document.body.appendChild(notificationContainer);
}

function showNotification(message, type = 'info', duration = 3000) {
    const container = document.querySelector('.notification-container');
    const notification = document.createElement('div');
    
    const typeStyles = {
        success: 'background: #10b981; color: white;',
        error: 'background: #ef4444; color: white;',
        warning: 'background: #f59e0b; color: white;',
        info: 'background: #3b82f6; color: white;'
    };
    
    notification.style.cssText = `
        ${typeStyles[type]}
        padding: 12px 16px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    notification.textContent = message;
    container.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (container.contains(notification)) {
                container.removeChild(notification);
            }
        }, 300);
    }, duration);
}

// ===== Theme Toggle (Future Enhancement) =====
function setupThemeToggle() {
    // This would implement dark/light theme switching
    // For now, just detect system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
        document.body.classList.add('dark-theme');
    }
}

// ===== Load Animations =====
function animateOnLoad() {
    // Fade in main content
    const mainContent = document.querySelector('.main-content');
    mainContent.classList.add('fade-in');
    
    // Stagger animation for cards
    const cards = document.querySelectorAll('.card, .stat-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in');
        }, index * 100);
    });
    
    // Slide in sidebar
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.add('slide-in-left');
}

// ===== Utility Functions =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== Performance Optimization =====
window.addEventListener('scroll', throttle(() => {
    // Handle scroll-based animations or loading
    const scrollTop = window.pageYOffset;
    
    // Parallax effect for header (subtle)
    const header = document.querySelector('.header');
    if (header) {
        header.style.transform = `translateY(${scrollTop * 0.1}px)`;
    }
}, 16));

// ===== Error Handling =====
window.addEventListener('error', function(e) {
    console.error('Dashboard error:', e.error);
    showNotification('An error occurred. Please refresh the page.', 'error');
});

// ===== Accessibility Enhancements =====
document.addEventListener('keydown', function(e) {
    // ESC key closes mobile menu
    if (e.key === 'Escape') {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        
        if (sidebar.classList.contains('open')) {
            sidebar.classList.remove('open');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

// ===== Progressive Web App Features =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => console.log('SW registered'))
            .catch(registrationError => console.log('SW registration failed'));
    });
}

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showNotification,
        debounce,
        throttle
    };
}

