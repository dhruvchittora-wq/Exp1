// Event counters
let loginCount = 0;
let logoutCount = 0;
let purchaseCount = 0;
let updateCount = 0;
let events = [];

// Get DOM elements
const eventTypeSelect = document.getElementById('eventType');
const userNameInput = document.getElementById('userName');
const itemNameInput = document.getElementById('itemName');
const itemGroup = document.getElementById('itemGroup');
const eventLog = document.getElementById('eventLog');

// Show/hide item input based on event type
eventTypeSelect.addEventListener('change', function() {
    if (this.value === 'purchase') {
        itemGroup.style.display = 'block';
        itemNameInput.focus();
    } else {
        itemGroup.style.display = 'none';
    }
});

// Allow Enter key to submit form
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && document.activeElement !== document.querySelector('.btn-primary')) {
        if (eventTypeSelect.value && userNameInput.value) {
            createEvent();
        }
    }
});

// Create event function
function createEvent() {
    const eventType = eventTypeSelect.value;
    const userName = userNameInput.value.trim();
    const itemName = itemNameInput.value.trim();

    // Validation
    if (!eventType) {
        showNotification('Please select an event type', 'error');
        return;
    }

    if (!userName) {
        showNotification('Please enter a user name', 'error');
        userNameInput.focus();
        return;
    }

    if (eventType === 'purchase' && !itemName) {
        showNotification('Please enter an item name', 'error');
        itemNameInput.focus();
        return;
    }

    // Process event
    let message = '';
    switch (eventType) {
        case 'login':
            loginCount++;
            message = `${userName} logged in`;
            break;
        case 'logout':
            logoutCount++;
            message = `${userName} logged out`;
            break;
        case 'purchase':
            purchaseCount++;
            message = `${userName} purchased ${itemName}`;
            break;
        case 'update':
            updateCount++;
            message = `${userName} updated profile`;
            break;
    }

    // Add to event log
    if (message) {
        addEventToLog(message, eventType);
        updateStats();
        showNotification('Event created successfully!', 'success');
    }

    // Clear form
    eventTypeSelect.value = '';
    userNameInput.value = '';
    itemNameInput.value = '';
    itemGroup.style.display = 'none';
    eventTypeSelect.focus();
}

// Add event to log
function addEventToLog(message, eventType) {
    const timestamp = new Date().toLocaleTimeString();
    const eventItem = document.createElement('div');
    eventItem.className = 'event-item';
    eventItem.innerHTML = `
        <span class="event-message">${message}</span>
        <span class="event-time">${timestamp}</span>
    `;

    // Remove empty message if present
    const emptyMessage = eventLog.querySelector('.empty-message');
    if (emptyMessage) {
        emptyMessage.remove();
    }

    // Add new event at the top
    eventLog.insertBefore(eventItem, eventLog.firstChild);

    // Add to events array for tracking
    events.unshift({
        message: message,
        timestamp: timestamp,
        type: eventType
    });

    // Animate the new event
    eventItem.style.animation = 'slideIn 0.3s ease';
}

// Update statistics
function updateStats() {
    document.getElementById('loginCount').textContent = loginCount;
    document.getElementById('logoutCount').textContent = logoutCount;
    document.getElementById('purchaseCount').textContent = purchaseCount;
    document.getElementById('updateCount').textContent = updateCount;
}

// Clear logs
function clearLogs() {
    if (events.length === 0) {
        showNotification('No logs to clear', 'info');
        return;
    }

    if (confirm('Are you sure you want to clear all logs? This action cannot be undone.')) {
        eventLog.innerHTML = '<p class="empty-message">No events yet. Create an event to get started!</p>';
        events = [];
        loginCount = 0;
        logoutCount = 0;
        purchaseCount = 0;
        updateCount = 0;
        updateStats();
        showNotification('All logs cleared successfully!', 'success');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notification if present
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Add styles for notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 1000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    `;

    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)';
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
    } else {
        notification.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animations to stylesheet
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(400px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(400px);
        }
    }
`;
document.head.appendChild(style);

// Initialize
console.log('EventMaestro UI loaded successfully!');
