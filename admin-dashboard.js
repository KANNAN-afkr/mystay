// Admin Dashboard JavaScript

// Show different sections
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    
    // Load data when section is shown
    if (sectionId === 'pending') {
        loadPendingRooms();
    } else if (sectionId === 'rooms') {
        loadApprovedRooms();
    } else if (sectionId === 'bookings') {
        loadAllBookings();
    } else if (sectionId === 'overview') {
        // Refresh stats when overview is shown
        const pendingRooms = JSON.parse(localStorage.getItem('pendingRooms') || '[]');
        const ownerRooms = JSON.parse(localStorage.getItem('ownerRooms') || '[]');
        const allBookings = JSON.parse(localStorage.getItem('allBookings') || '[]');
        const totalRevenue = calculateRevenue();
        
        document.getElementById('pending-count').textContent = pendingRooms.length;
        document.getElementById('total-rooms').textContent = ownerRooms.length;
        document.getElementById('total-bookings').textContent = allBookings.length;
        document.getElementById('total-revenue').textContent = `₹${totalRevenue}`;
        
        loadCityStats();
    }
}

// Load pending rooms for approval
function loadPendingRooms() {
    const pendingList = document.getElementById('pending-rooms-list');
    if (!pendingList) return;
    
    const pendingRooms = JSON.parse(localStorage.getItem('pendingRooms') || '[]');
    
    if (pendingRooms.length === 0) {
        pendingList.innerHTML = '<p>No rooms pending approval.</p>';
        return;
    }
    
    pendingList.innerHTML = pendingRooms.map(room => `
        <div class="admin-item" style="border-left: 4px solid #ff6600;">
            <div style="display: flex; justify-content: space-between; align-items: start;">
                <div style="flex: 1;">
                    <h4>${room.name}</h4>
                    <p><strong>📍 Location:</strong> ${room.address}, ${room.area}, ${room.city}</p>
                    <p><strong>💰 Pricing:</strong> ₹${room.hourlyRate}/hour | Family Pack: ₹${room.familyPackPrice} (${room.familyPackHours}h)</p>
                    <p><strong>👤 Owner:</strong> ${room.ownerEmail}</p>
                    <p><strong>📅 Submitted:</strong> ${new Date(room.submittedAt).toLocaleDateString()}</p>
                    ${room.photos && room.photos.length > 0 ? `
                        <div class="room-photos" style="margin: 10px 0;">
                            ${room.photos.slice(0, 3).map(photo => `<img src="${photo}" style="width: 60px; height: 60px; object-fit: cover; margin: 2px; border-radius: 4px;">`).join('')}
                            ${room.photos.length > 3 ? `<span style="font-size: 12px; color: #666;">+${room.photos.length - 3} more</span>` : ''}
                        </div>
                    ` : ''}
                    <div class="amenities">
                        ${room.amenities.wifi ? '<span class="amenity">📶 WiFi</span>' : ''}
                        ${room.amenities.ac ? '<span class="amenity">❄️ AC</span>' : ''}
                        ${room.amenities.food ? '<span class="amenity">🍽️ Food</span>' : ''}
                    </div>
                </div>
                <div style="display: flex; gap: 10px; margin-left: 20px;">
                    <button onclick="approveRoom(${room.id})" style="background: #28a745; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">✅ Approve</button>
                    <button onclick="rejectRoom(${room.id})" style="background: #dc3545; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">❌ Reject</button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Update pending count
    document.getElementById('pending-count').textContent = pendingRooms.length;
}

// Approve room
function approveRoom(roomId) {
    if (confirm('Approve this room for listing?')) {
        let pendingRooms = JSON.parse(localStorage.getItem('pendingRooms') || '[]');
        let ownerRooms = JSON.parse(localStorage.getItem('ownerRooms') || '[]');
        
        const roomIndex = pendingRooms.findIndex(room => room.id === roomId);
        if (roomIndex !== -1) {
            const approvedRoom = pendingRooms[roomIndex];
            approvedRoom.status = 'active';
            approvedRoom.approvedAt = new Date().toISOString();
            
            // Move to approved rooms
            ownerRooms.push(approvedRoom);
            pendingRooms.splice(roomIndex, 1);
            
            localStorage.setItem('ownerRooms', JSON.stringify(ownerRooms));
            localStorage.setItem('pendingRooms', JSON.stringify(pendingRooms));
            
            alert('✅ Room approved and is now live on the platform!');
            loadPendingRooms();
        }
    }
}

// Reject room
function rejectRoom(roomId) {
    const reason = prompt('Enter rejection reason (optional):');
    if (reason !== null) {
        let pendingRooms = JSON.parse(localStorage.getItem('pendingRooms') || '[]');
        pendingRooms = pendingRooms.filter(room => room.id !== roomId);
        localStorage.setItem('pendingRooms', JSON.stringify(pendingRooms));
        
        alert('❌ Room rejected and removed from pending list.');
        loadPendingRooms();
    }
}

// Load approved rooms
function loadApprovedRooms(filteredRooms = null) {
    const roomsList = document.getElementById('admin-rooms-list');
    if (!roomsList) return;
    
    const ownerRooms = filteredRooms || JSON.parse(localStorage.getItem('ownerRooms') || '[]');
    
    if (ownerRooms.length === 0) {
        roomsList.innerHTML = '<p>No rooms found for the selected filter.</p>';
        return;
    }
    
    roomsList.innerHTML = ownerRooms.map(room => `
        <div class="admin-item">
            <h4>${room.name}</h4>
            <p><strong>📍 Location:</strong> ${room.address}, ${room.area}, ${room.city}</p>
            <p><strong>💰 Pricing:</strong> ₹${room.hourlyRate}/hour</p>
            <p><strong>👤 Owner:</strong> ${room.ownerEmail}</p>
            <p><strong>📅 Approved:</strong> ${room.approvedAt ? new Date(room.approvedAt).toLocaleDateString() : 'N/A'}</p>
            <span class="status active">Active</span>
            <button class="delete-btn" onclick="deactivateRoom(${room.id})">🚫 Deactivate</button>
        </div>
    `).join('');
}

// Filter rooms by city
function filterRoomsByCity(city) {
    const ownerRooms = JSON.parse(localStorage.getItem('ownerRooms') || '[]');
    
    if (city === 'all') {
        loadApprovedRooms();
        return;
    }
    
    const filteredRooms = ownerRooms.filter(room => room.city === city);
    loadApprovedRooms(filteredRooms);
}

// Deactivate room
function deactivateRoom(roomId) {
    if (confirm('Deactivate this room? It will be removed from listings.')) {
        let ownerRooms = JSON.parse(localStorage.getItem('ownerRooms') || '[]');
        ownerRooms = ownerRooms.filter(room => room.id !== roomId);
        localStorage.setItem('ownerRooms', JSON.stringify(ownerRooms));
        
        alert('Room deactivated successfully.');
        loadApprovedRooms();
    }
}

// Load all bookings for admin
function loadAllBookings(filteredBookings = null) {
    const bookingsList = document.getElementById('admin-bookings-list');
    if (!bookingsList) return;
    
    const allBookings = filteredBookings || JSON.parse(localStorage.getItem('allBookings') || '[]');
    
    if (allBookings.length === 0) {
        bookingsList.innerHTML = '<p>No bookings found for the selected filter.</p>';
        return;
    }
    
    bookingsList.innerHTML = allBookings.map(booking => {
        const checkIn = new Date(booking.createdAt);
        const checkOut = new Date(checkIn.getTime() + (booking.hours * 60 * 60 * 1000));
        
        return `
            <div class="admin-item">
                <h4>Booking #${booking.bookingId}</h4>
                <p><strong>🏨 Room:</strong> ${booking.name}</p>
                <p><strong>📍 Location:</strong> ${booking.address}, ${booking.city}</p>
                <p><strong>👤 User:</strong> ${booking.userEmail}</p>
                <p><strong>📅 Check-in:</strong> ${checkIn.toLocaleString()}</p>
                <p><strong>📅 Check-out:</strong> ${checkOut.toLocaleString()}</p>
                <p><strong>⏰ Duration:</strong> ${booking.hours} hours (${booking.type})</p>
                <p><strong>💰 Amount:</strong> ₹${booking.price}</p>
                <span class="status active">Confirmed</span>
            </div>
        `;
    }).join('');
}

// Filter bookings by predefined periods
function filterBookings(period) {
    const allBookings = JSON.parse(localStorage.getItem('allBookings') || '[]');
    const now = new Date();
    let filteredBookings = [];
    
    switch(period) {
        case 'today':
            filteredBookings = allBookings.filter(booking => {
                const bookingDate = new Date(booking.createdAt);
                return bookingDate.toDateString() === now.toDateString();
            });
            break;
        case 'yesterday':
            const yesterday = new Date(now);
            yesterday.setDate(yesterday.getDate() - 1);
            filteredBookings = allBookings.filter(booking => {
                const bookingDate = new Date(booking.createdAt);
                return bookingDate.toDateString() === yesterday.toDateString();
            });
            break;
        case 'week':
            const weekAgo = new Date(now);
            weekAgo.setDate(weekAgo.getDate() - 7);
            filteredBookings = allBookings.filter(booking => {
                const bookingDate = new Date(booking.createdAt);
                return bookingDate >= weekAgo;
            });
            break;
        case 'all':
        default:
            filteredBookings = allBookings;
            break;
    }
    
    loadAllBookings(filteredBookings);
}

// Filter bookings by date range
function filterBookingsByRange() {
    const dateFrom = document.getElementById('date-from').value;
    const dateTo = document.getElementById('date-to').value;
    
    if (!dateFrom || !dateTo) {
        alert('Please select both from and to dates.');
        return;
    }
    
    const allBookings = JSON.parse(localStorage.getItem('allBookings') || '[]');
    const fromDate = new Date(dateFrom);
    const toDate = new Date(dateTo);
    toDate.setHours(23, 59, 59, 999); // Include full end date
    
    const filteredBookings = allBookings.filter(booking => {
        const bookingDate = new Date(booking.createdAt);
        return bookingDate >= fromDate && bookingDate <= toDate;
    });
    
    loadAllBookings(filteredBookings);
}

// Calculate total revenue
function calculateRevenue() {
    const allBookings = JSON.parse(localStorage.getItem('allBookings') || '[]');
    return allBookings.reduce((total, booking) => total + parseInt(booking.price), 0);
}

// Load city statistics
function loadCityStats() {
    const cityStatsEl = document.getElementById('city-rooms-stats');
    if (!cityStatsEl) return;
    
    const ownerRooms = JSON.parse(localStorage.getItem('ownerRooms') || '[]');
    const cityStats = {};
    
    ownerRooms.forEach(room => {
        if (!cityStats[room.city]) {
            cityStats[room.city] = 0;
        }
        cityStats[room.city]++;
    });
    
    const cities = ['Mumbai', 'Chennai', 'Bangalore', 'Delhi', 'Coimbatore', 'Pune', 'Hyderabad'];
    
    cityStatsEl.innerHTML = cities.map(city => {
        const count = cityStats[city] || 0;
        return `
            <div class="city-stat-item" style="display: flex; justify-content: space-between; padding: 8px; border: 1px solid #ddd; margin: 4px 0; border-radius: 4px;">
                <span class="city-name">🏢 ${city}:</span>
                <span class="room-count">${count} active rooms</span>
            </div>
        `;
    }).join('');
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    loadPendingRooms();
    loadAllBookings();
    
    // Update stats
    const pendingRooms = JSON.parse(localStorage.getItem('pendingRooms') || '[]');
    const ownerRooms = JSON.parse(localStorage.getItem('ownerRooms') || '[]');
    const allBookings = JSON.parse(localStorage.getItem('allBookings') || '[]');
    const totalRevenue = calculateRevenue();
    
    document.getElementById('pending-count').textContent = pendingRooms.length;
    document.getElementById('total-rooms').textContent = ownerRooms.length;
    document.getElementById('total-bookings').textContent = allBookings.length;
    document.getElementById('total-revenue').textContent = `₹${totalRevenue}`;
    
    loadCityStats();
});

// Logout function
function logout() {
    localStorage.removeItem('userType');
    localStorage.removeItem('userEmail');
    window.location.href = 'login.html';
}