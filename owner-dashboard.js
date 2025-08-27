// Owner Dashboard JavaScript

let selectedPhotos = [];

// Show different sections
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
}

// Photo upload handling
document.addEventListener('DOMContentLoaded', function() {
    const photoInput = document.getElementById('roomPhotos');
    const photoPreview = document.getElementById('photo-preview');
    
    if (photoInput) {
        photoInput.addEventListener('change', function(e) {
            const files = Array.from(e.target.files);
            selectedPhotos = [];
            photoPreview.innerHTML = '';
            
            files.forEach((file, index) => {
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        selectedPhotos.push(e.target.result);
                        
                        const img = document.createElement('img');
                        img.src = e.target.result;
                        img.style.width = '100px';
                        img.style.height = '100px';
                        img.style.objectFit = 'cover';
                        img.style.borderRadius = '8px';
                        img.style.border = '2px solid #ddd';
                        
                        photoPreview.appendChild(img);
                    };
                    reader.readAsDataURL(file);
                }
            });
        });
    }
    
    // Form submission
    const addRoomForm = document.getElementById('addRoomForm');
    if (addRoomForm) {
        addRoomForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const roomData = {
                name: document.getElementById('roomName').value,
                address: document.getElementById('roomAddress').value,
                city: document.getElementById('roomCity').value,
                area: document.getElementById('roomArea').value,
                hourlyRate: document.getElementById('hourlyRate').value,
                familyPackPrice: document.getElementById('familyPackPrice').value,
                familyPackHours: document.getElementById('familyPackHours').value,
                photos: selectedPhotos,
                amenities: {
                    wifi: document.getElementById('wifi').checked,
                    ac: document.getElementById('ac').checked,
                    food: document.getElementById('food').checked
                }
            };
            
            // Save to localStorage as pending approval
            let ownerRooms = JSON.parse(localStorage.getItem('ownerRooms') || '[]');
            let pendingRooms = JSON.parse(localStorage.getItem('pendingRooms') || '[]');
            
            roomData.id = Date.now();
            roomData.status = 'pending';
            roomData.submittedAt = new Date().toISOString();
            roomData.ownerEmail = localStorage.getItem('userEmail') || 'owner@demo.com';
            
            pendingRooms.push(roomData);
            localStorage.setItem('pendingRooms', JSON.stringify(pendingRooms));
            
            alert('✅ Room submitted for approval! Admin will review and approve your room.');
            addRoomForm.reset();
            selectedPhotos = [];
            document.getElementById('photo-preview').innerHTML = '';
            
            loadOwnerRooms();
        });
    }
    
    loadOwnerRooms();
    loadOwnerBookings();
});

// Load owner's rooms (both approved and pending)
function loadOwnerRooms() {
    const roomsList = document.getElementById('owner-rooms-list');
    if (!roomsList) return;
    
    const ownerEmail = localStorage.getItem('userEmail') || 'owner@demo.com';
    const ownerRooms = JSON.parse(localStorage.getItem('ownerRooms') || '[]');
    const pendingRooms = JSON.parse(localStorage.getItem('pendingRooms') || '[]');
    
    const myApprovedRooms = ownerRooms.filter(room => room.ownerEmail === ownerEmail);
    const myPendingRooms = pendingRooms.filter(room => room.ownerEmail === ownerEmail);
    const allMyRooms = [...myApprovedRooms, ...myPendingRooms];
    
    if (allMyRooms.length === 0) {
        roomsList.innerHTML = '<p>No rooms added yet. Add your first room!</p>';
        return;
    }
    
    roomsList.innerHTML = allMyRooms.map(room => {
        const isPending = room.status === 'pending';
        const statusColor = isPending ? '#ff6600' : '#28a745';
        const statusText = isPending ? 'Pending Approval' : 'Active';
        const statusIcon = isPending ? '⏳' : '✅';
        
        return `
            <div class="room-item" style="border-left: 4px solid ${statusColor};">
                <div style="display: flex; justify-content: space-between; align-items: start;">
                    <div style="flex: 1;">
                        <h4>${room.name}</h4>
                        <p><strong>📍 Location:</strong> ${room.address}, ${room.area}, ${room.city}</p>
                        <p><strong>💰 Hourly Rate:</strong> ₹${room.hourlyRate}</p>
                        <p><strong>👨👩👧👦 Family Pack:</strong> ₹${room.familyPackPrice} (${room.familyPackHours} hours)</p>
                        ${room.photos && room.photos.length > 0 ? `
                            <div class="room-photos">
                                ${room.photos.slice(0, 3).map(photo => `<img src="${photo}" style="width: 60px; height: 60px; object-fit: cover; margin: 2px; border-radius: 4px;">`).join('')}
                                ${room.photos.length > 3 ? `<span style="font-size: 12px; color: #666;">+${room.photos.length - 3} more</span>` : ''}
                            </div>
                        ` : ''}
                        <div class="amenities">
                            ${room.amenities.wifi ? '<span class="amenity">📶 WiFi</span>' : ''}
                            ${room.amenities.ac ? '<span class="amenity">❄️ AC</span>' : ''}
                            ${room.amenities.food ? '<span class="amenity">🍽️ Food</span>' : ''}
                        </div>
                        ${isPending ? `<p style="color: #666; font-size: 12px; margin-top: 8px;">📅 Submitted: ${new Date(room.submittedAt).toLocaleDateString()}</p>` : ''}
                    </div>
                    <div style="text-align: right;">
                        <span class="status" style="background: ${statusColor}; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px;">
                            ${statusIcon} ${statusText}
                        </span>
                        ${!isPending ? `<br><button class="delete-btn" onclick="deleteRoom(${room.id})" style="margin-top: 8px;">🗑️ Delete</button>` : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Load owner's bookings
function loadOwnerBookings() {
    const bookingsList = document.getElementById('owner-bookings-list');
    if (!bookingsList) return;
    
    const ownerEmail = localStorage.getItem('userEmail') || 'owner@demo.com';
    const allBookings = JSON.parse(localStorage.getItem('allBookings') || '[]');
    const ownerRooms = JSON.parse(localStorage.getItem('ownerRooms') || '[]');
    
    // Get owner's room names
    const ownerRoomNames = ownerRooms.filter(room => room.ownerEmail === ownerEmail).map(room => room.name);
    
    // Filter bookings for owner's rooms
    const ownerBookings = allBookings.filter(booking => ownerRoomNames.includes(booking.name));
    
    if (ownerBookings.length === 0) {
        bookingsList.innerHTML = '<p>No bookings for your rooms yet.</p>';
        return;
    }
    
    bookingsList.innerHTML = ownerBookings.map(booking => {
        const checkIn = new Date(booking.createdAt);
        const checkOut = new Date(checkIn.getTime() + (booking.hours * 60 * 60 * 1000));
        
        return `
            <div class="booking-item">
                <h4>Booking #${booking.bookingId}</h4>
                <p><strong>🏨 Room:</strong> ${booking.name}</p>
                <p><strong>📍 Location:</strong> ${booking.address}, ${booking.city}</p>
                <p><strong>👤 Customer:</strong> ${booking.userEmail}</p>
                <p><strong>📅 Check-in:</strong> ${checkIn.toLocaleString()}</p>
                <p><strong>📅 Check-out:</strong> ${checkOut.toLocaleString()}</p>
                <p><strong>⏰ Duration:</strong> ${booking.hours} hours (${booking.type})</p>
                <p><strong>💰 Amount:</strong> ₹${booking.price}</p>
                <span class="status active">Confirmed</span>
            </div>
        `;
    }).join('');
}

// Delete room (only approved rooms can be deleted)
function deleteRoom(roomId) {
    if (confirm('Are you sure you want to delete this room?')) {
        let ownerRooms = JSON.parse(localStorage.getItem('ownerRooms') || '[]');
        ownerRooms = ownerRooms.filter(room => room.id !== roomId);
        localStorage.setItem('ownerRooms', JSON.stringify(ownerRooms));
        loadOwnerRooms();
        alert('Room deleted successfully!');
    }
}

// Logout function
function logout() {
    localStorage.removeItem('userType');
    localStorage.removeItem('userEmail');
    window.location.href = 'login.html';
}