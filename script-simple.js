let map, selectedRoom, userLocation = null;

function generatePhotoPlaceholder(photoId) {
    const gradients = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
        'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    ];
    const hash = photoId.split('').reduce((a, b) => { a = ((a << 5) - a) + b.charCodeAt(0); return a & a; }, 0);
    return gradients[Math.abs(hash) % gradients.length];
}

function getAllRooms() {
    const defaultRooms = [
        // Chennai Area
        { id: 1, name: "Cozy Stay Chennai", city: "Chennai", area: "T.Nagar", lat: 13.0827, lng: 80.2707, hourlyRate: 200, familyPack: { price: 3000, duration: 24 }, address: "123 MG Road, T.Nagar, Chennai", rating: 4.5, status: 'active', photos: ["1", "2", "3"], amenities: {wifi: true, ac: true, food: true} },
        { id: 5, name: "Marina Beach Resort", city: "Chennai", area: "Marina", lat: 13.0478, lng: 80.2838, hourlyRate: 180, familyPack: { price: 2800, duration: 24 }, address: "Marina Beach Road, Chennai", rating: 4.2, status: 'active', photos: ["4", "5", "6"], amenities: {wifi: true, ac: true, food: false} },
        { id: 6, name: "Airport Inn Chennai", city: "Chennai", area: "Pallavaram", lat: 12.9941, lng: 80.1709, hourlyRate: 220, familyPack: { price: 3200, duration: 24 }, address: "Near Airport, Pallavaram, Chennai", rating: 4.0, status: 'active', photos: ["7", "8"], amenities: {wifi: true, ac: true, food: true} },
        { id: 26, name: "Adyar Park Hotel", city: "Chennai", area: "Adyar", lat: 13.0067, lng: 80.2206, hourlyRate: 240, familyPack: { price: 3400, duration: 24 }, address: "Adyar, Chennai", rating: 4.3, status: 'active', photos: ["9", "10", "11"], amenities: {wifi: true, ac: true, food: true} },
        { id: 27, name: "Velachery IT Stay", city: "Chennai", area: "Velachery", lat: 12.9759, lng: 80.2201, hourlyRate: 190, familyPack: { price: 2900, duration: 24 }, address: "Velachery Main Road, Chennai", rating: 4.1, status: 'active', photos: ["12", "13"], amenities: {wifi: true, ac: false, food: false} },
        { id: 28, name: "Anna Nagar Comfort", city: "Chennai", area: "Anna Nagar", lat: 13.0850, lng: 80.2101, hourlyRate: 210, familyPack: { price: 3100, duration: 24 }, address: "Anna Nagar West, Chennai", rating: 4.2, status: 'active', photos: ["14", "15"], amenities: {wifi: true, ac: true, food: false} },
        
        // Bangalore Area
        { id: 2, name: "Urban Hostel Bangalore", city: "Bangalore", area: "Brigade Road", lat: 12.9716, lng: 77.5946, hourlyRate: 250, familyPack: { price: 3500, duration: 24 }, address: "456 Brigade Road, Bangalore", rating: 4.2, status: 'active', photos: ["16", "17", "18"], amenities: {wifi: true, ac: true, food: true} },
        { id: 7, name: "Tech Park Stay", city: "Bangalore", area: "Electronic City", lat: 12.9352, lng: 77.6245, hourlyRate: 280, familyPack: { price: 3800, duration: 24 }, address: "Electronic City, Bangalore", rating: 4.4, status: 'active', photos: ["19", "20", "21", "22"], amenities: {wifi: true, ac: true, food: false} },
        { id: 8, name: "Koramangala Rooms", city: "Bangalore", area: "Koramangala", lat: 12.9279, lng: 77.6271, hourlyRate: 260, familyPack: { price: 3600, duration: 24 }, address: "Koramangala 5th Block, Bangalore", rating: 4.1, status: 'active', photos: ["23", "24"], amenities: {wifi: true, ac: false, food: true} },
        { id: 29, name: "Whitefield Tech Hub", city: "Bangalore", area: "Whitefield", lat: 12.9698, lng: 77.7500, hourlyRate: 290, familyPack: { price: 3900, duration: 24 }, address: "Whitefield Main Road, Bangalore", rating: 4.3, status: 'active', photos: ["25", "26", "27"], amenities: {wifi: true, ac: true, food: true} },
        { id: 30, name: "Indiranagar Boutique", city: "Bangalore", area: "Indiranagar", lat: 12.9719, lng: 77.6412, hourlyRate: 320, familyPack: { price: 4200, duration: 24 }, address: "100 Feet Road, Indiranagar, Bangalore", rating: 4.5, status: 'active', photos: ["28", "29"], amenities: {wifi: true, ac: true, food: true} },
        
        // Mumbai Area
        { id: 3, name: "Budget Inn Mumbai", city: "Mumbai", area: "Bandra", lat: 19.0760, lng: 72.8777, hourlyRate: 300, familyPack: { price: 4000, duration: 24 }, address: "789 Linking Road, Bandra, Mumbai", rating: 4.0, status: 'active', photos: ["30", "31"], amenities: {wifi: true, ac: true, food: false} },
        { id: 9, name: "Andheri Business Hotel", city: "Mumbai", area: "Andheri", lat: 19.1136, lng: 72.8697, hourlyRate: 320, familyPack: { price: 4200, duration: 24 }, address: "Andheri East, Mumbai", rating: 4.3, status: 'active', photos: ["32", "33", "34"], amenities: {wifi: true, ac: true, food: true} },
        { id: 10, name: "Powai Lake View", city: "Mumbai", area: "Powai", lat: 19.1197, lng: 72.9073, hourlyRate: 350, familyPack: { price: 4500, duration: 24 }, address: "Powai, Mumbai", rating: 4.6, status: 'active', photos: ["35", "36", "37", "38"], amenities: {wifi: true, ac: true, food: true} },
        { id: 23, name: "Worli Sea View Stay", city: "Mumbai", area: "Worli", lat: 19.0176, lng: 72.8162, hourlyRate: 380, familyPack: { price: 4800, duration: 24 }, address: "Worli Sea Face, Mumbai", rating: 4.5, status: 'active', photos: ["39", "40", "41"], amenities: {wifi: true, ac: true, food: true} },
        { id: 24, name: "Colaba Heritage Inn", city: "Mumbai", area: "Colaba", lat: 18.9067, lng: 72.8147, hourlyRate: 420, familyPack: { price: 5200, duration: 24 }, address: "Colaba Causeway, Mumbai", rating: 4.4, status: 'active', photos: ["42", "43"], amenities: {wifi: true, ac: false, food: true} },
        { id: 25, name: "Juhu Beach Resort", city: "Mumbai", area: "Juhu", lat: 19.0990, lng: 72.8265, hourlyRate: 450, familyPack: { price: 5500, duration: 24 }, address: "Juhu Beach Road, Mumbai", rating: 4.7, status: 'active', photos: ["44", "45", "46"], amenities: {wifi: true, ac: true, food: true} },
        
        // Delhi Area
        { id: 4, name: "Comfort Lodge Delhi", city: "Delhi", lat: 28.6139, lng: 77.2090, hourlyRate: 280, familyPack: { price: 3800, duration: 24 }, address: "321 CP, New Delhi", rating: 4.3, status: 'active', photos: ["47", "48"], amenities: {wifi: true, ac: true, food: true} },
        { id: 11, name: "Gurgaon Corporate Stay", city: "Gurgaon", lat: 28.4595, lng: 77.0266, hourlyRate: 300, familyPack: { price: 4000, duration: 24 }, address: "Cyber City, Gurgaon", rating: 4.4, status: 'active', photos: ["49", "50", "51"], amenities: {wifi: true, ac: true, food: false} },
        { id: 12, name: "Noida Sector 18 Inn", city: "Noida", lat: 28.5706, lng: 77.3272, hourlyRate: 240, familyPack: { price: 3400, duration: 24 }, address: "Sector 18, Noida", rating: 4.1, status: 'active', photos: ["52", "53"], amenities: {wifi: true, ac: false, food: true} },
        
        // Pune Area
        { id: 13, name: "Pune IT Hub Stay", city: "Pune", lat: 18.5204, lng: 73.8567, hourlyRate: 220, familyPack: { price: 3200, duration: 24 }, address: "Hinjewadi, Pune", rating: 4.2, status: 'active', photos: ["54", "55"], amenities: {wifi: true, ac: true, food: false} },
        { id: 14, name: "Koregaon Park Hotel", city: "Pune", lat: 18.5362, lng: 73.8958, hourlyRate: 260, familyPack: { price: 3600, duration: 24 }, address: "Koregaon Park, Pune", rating: 4.5, status: 'active', photos: ["56", "57", "58"], amenities: {wifi: true, ac: true, food: true} },
        
        // Hyderabad Area
        { id: 15, name: "Hitech City Rooms", city: "Hyderabad", lat: 17.4435, lng: 78.3772, hourlyRate: 200, familyPack: { price: 3000, duration: 24 }, address: "Hitech City, Hyderabad", rating: 4.0, status: 'active', photos: ["59", "60"], amenities: {wifi: true, ac: false, food: true} },
        { id: 16, name: "Banjara Hills Stay", city: "Hyderabad", lat: 17.4126, lng: 78.4482, hourlyRate: 280, familyPack: { price: 3800, duration: 24 }, address: "Banjara Hills, Hyderabad", rating: 4.4, status: 'active', photos: ["61", "62", "63"], amenities: {wifi: true, ac: true, food: true} },
        
        // Coimbatore Area (Your Location)
        { id: 17, name: "BK Pudur Comfort Stay", city: "Coimbatore", area: "BK Pudur", lat: 11.0168, lng: 76.9558, hourlyRate: 150, familyPack: { price: 2200, duration: 24 }, address: "BK Pudur, Coimbatore", rating: 4.2, status: 'active', photos: ["64", "65"], amenities: {wifi: true, ac: true, food: true} },
        { id: 18, name: "Kuniyamuthur Lodge", city: "Coimbatore", area: "Kuniyamuthur", lat: 11.0510, lng: 76.9510, hourlyRate: 120, familyPack: { price: 2000, duration: 24 }, address: "Kuniyamuthur, Coimbatore", rating: 4.0, status: 'active', photos: ["66", "67", "68"], amenities: {wifi: true, ac: false, food: false} },
        { id: 19, name: "Coimbatore Central Inn", city: "Coimbatore", area: "RS Puram", lat: 11.0041, lng: 76.9674, hourlyRate: 180, familyPack: { price: 2500, duration: 24 }, address: "RS Puram, Coimbatore", rating: 4.3, status: 'active', photos: ["69", "70", "71"], amenities: {wifi: true, ac: true, food: true} },
        { id: 20, name: "Peelamedu Business Hotel", city: "Coimbatore", area: "Peelamedu", lat: 11.0302, lng: 77.0082, hourlyRate: 200, familyPack: { price: 2800, duration: 24 }, address: "Peelamedu, Coimbatore", rating: 4.1, status: 'active', photos: ["72", "73"], amenities: {wifi: true, ac: true, food: false} },
        { id: 21, name: "Gandhipuram Stay", city: "Coimbatore", area: "Gandhipuram", lat: 11.0183, lng: 76.9725, hourlyRate: 160, familyPack: { price: 2300, duration: 24 }, address: "Gandhipuram, Coimbatore", rating: 4.4, status: 'active', photos: ["74", "75", "76", "77"], amenities: {wifi: true, ac: true, food: true} },
        { id: 22, name: "Saibaba Colony Rooms", city: "Coimbatore", area: "Saibaba Colony", lat: 11.0230, lng: 76.9350, hourlyRate: 140, familyPack: { price: 2100, duration: 24 }, address: "Saibaba Colony, Coimbatore", rating: 4.0, status: 'active', photos: ["78", "79"], amenities: {wifi: false, ac: true, food: false} }
    ];
    
    const ownerRooms = JSON.parse(localStorage.getItem('ownerRooms') || '[]');
    const formattedOwnerRooms = ownerRooms.map(room => ({
        id: room.id || Date.now(),
        name: room.name,
        city: room.city,
        area: room.area,
        lat: 11.0168, // Default coordinates
        lng: 76.9558,
        hourlyRate: parseInt(room.hourlyRate),
        familyPack: { price: parseInt(room.familyPackPrice), duration: parseInt(room.familyPackHours) },
        address: room.address,
        rating: 4.0,
        status: 'active',
        photos: room.photos || [],
        amenities: room.amenities || {}
    }));
    return [...defaultRooms, ...formattedOwnerRooms];
}



function initBookingPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const roomName = decodeURIComponent(urlParams.get('room'));
    
    const rooms = getAllRooms();
    selectedRoom = rooms.find(room => room.name === roomName);
    
    if (selectedRoom) {
        document.getElementById('room-name').textContent = selectedRoom.name;
        document.getElementById('room-address').textContent = selectedRoom.address;
        document.getElementById('room-city').textContent = selectedRoom.city;
        document.getElementById('hourly-price').textContent = selectedRoom.hourlyRate;
        document.getElementById('family-price').textContent = selectedRoom.familyPack.price;
        document.getElementById('stay-duration').textContent = selectedRoom.familyPack.duration;
        
    }
}

// Get directions function
function getDirections() {
    if (selectedRoom) {
        const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${selectedRoom.lat},${selectedRoom.lng}`;
        window.open(googleMapsUrl, '_blank');
    }
}



document.addEventListener("DOMContentLoaded", function () {
    // Load rooms on homepage
    if (document.getElementById("rooms-list")) {
        const rooms = getAllRooms();
        displayRooms(rooms);
        updateResultsCount(rooms.length);
    }
    
    // Initialize booking page
    if (document.getElementById("room-name")) {
        initBookingPage();
    }
    

    
    function displayRooms(roomList) {
        document.getElementById("rooms-list").innerHTML = "";
        roomList.forEach(room => {
            const photosHtml = room.photos && room.photos.length > 0 ? 
                `<div class="room-photos" style="position: relative;">
                    <img src="images/${room.photos[0]}.jpg" style="width: 100%; height: 150px; object-fit: cover; border-radius: 8px; margin-bottom: 10px; cursor: pointer;" onclick="openPhotoGallery(${JSON.stringify(room.photos).replace(/"/g, '&quot;')})" onerror="this.onerror=null; this.src='images/${room.photos[0]}.png'; this.onerror=function(){this.style.display='none'; this.nextElementSibling.style.display='flex';}">
                    <div class="room-photo-placeholder" style="background: ${generatePhotoPlaceholder(room.photos[0])}; cursor: pointer; width: 100%; height: 150px; border-radius: 8px; margin-bottom: 10px; display: none; align-items: center; justify-content: center; color: white; font-weight: bold; text-shadow: 1px 1px 2px rgba(0,0,0,0.7);" onclick="openPhotoGallery(${JSON.stringify(room.photos).replace(/"/g, '&quot;')})">
                        🏠 ${room.name.split(' ')[0]} Room
                    </div>
                    ${room.photos.length > 1 ? `<span class="photo-count">${room.photos.length} photos</span>` : ''}
                </div>` : '';
            
            const amenitiesHtml = room.amenities ? 
                `<div class="amenities">
                    ${room.amenities.wifi ? '<span class="amenity">📶 WiFi</span>' : ''}
                    ${room.amenities.ac ? '<span class="amenity">❄️ AC</span>' : ''}
                    ${room.amenities.food ? '<span class="amenity">🍽️ Food</span>' : ''}
                </div>` : '';
            
            document.getElementById("rooms-list").innerHTML += `
                <div class="room-card">
                    ${photosHtml}
                    <h3>${room.name}</h3>
                    <p>📍 ${room.city}${room.area ? `, ${room.area}` : ''}</p>
                    <p class="area-info">📍 ${room.address}</p>
                    <p class="room-price">₹${room.hourlyRate}/hour</p>
                    <p>⭐ ${room.rating}/5</p>
                    ${amenitiesHtml}
                    <button class="book-now" data-room='${JSON.stringify(room)}'>Book Now</button>
                </div>`;
        });

        document.querySelectorAll(".book-now").forEach(button => {
            button.addEventListener("click", function () {
                const roomData = JSON.parse(this.getAttribute("data-room"));
                window.location.href = `booking.html?room=${encodeURIComponent(roomData.name)}&lat=${roomData.lat}&lng=${roomData.lng}`;
            });
        });
    }

    // Enhanced search functionality
    window.searchRooms = function () {
        const query = document.getElementById("search-city").value.toLowerCase().trim();
        const rooms = getAllRooms();
        
        if (!query) {
            displayRooms(rooms);
            updateResultsCount(rooms.length);
            return;
        }
        
        const filteredRooms = rooms.filter(room => {
            const cityMatch = room.city.toLowerCase().includes(query);
            const nameMatch = room.name.toLowerCase().includes(query);
            const areaMatch = room.area && room.area.toLowerCase().includes(query);
            const addressMatch = room.address.toLowerCase().includes(query);
            
            // Enhanced search for partial matches
            const queryWords = query.split(' ');
            const nameWords = room.name.toLowerCase().split(' ');
            const cityWords = room.city.toLowerCase().split(' ');
            const areaWords = room.area ? room.area.toLowerCase().split(' ') : [];
            
            // Check if any query word matches any word in name, city, or area
            const wordMatch = queryWords.some(queryWord => 
                nameWords.some(nameWord => nameWord.includes(queryWord)) ||
                cityWords.some(cityWord => cityWord.includes(queryWord)) ||
                areaWords.some(areaWord => areaWord.includes(queryWord))
            );
            
            // Handle "city area" searches like "mumbai worli", "chennai adyar"
            const queryParts = query.split(' ');
            if (queryParts.length >= 2) {
                const cityPart = queryParts[0];
                const areaPart = queryParts.slice(1).join(' ');
                
                const cityAreaMatch = room.city.toLowerCase().includes(cityPart) && 
                                    (room.area && room.area.toLowerCase().includes(areaPart));
                
                if (cityAreaMatch) return true;
            }
            
            return cityMatch || nameMatch || areaMatch || addressMatch || wordMatch;
        });
        
        displayRooms(filteredRooms);
        updateResultsCount(filteredRooms.length);
        document.getElementById('filter-section').style.display = 'none';
        
        // Show search result message
        if (filteredRooms.length > 0) {
            showSearchResultMessage(query, filteredRooms.length);
        } else {
            showNoResultsMessage(query);
        }
    };
    
    function showSearchResultMessage(query, count) {
        const message = document.createElement('div');
        message.className = 'search-result-message';
        message.innerHTML = `🔍 Found ${count} room${count !== 1 ? 's' : ''} for "${query}"`;
        
        const resultsSection = document.querySelector('.results-section');
        const existingMessage = resultsSection.querySelector('.search-result-message');
        if (existingMessage) existingMessage.remove();
        
        resultsSection.insertBefore(message, document.getElementById('rooms-list'));
        
        setTimeout(() => message.remove(), 5000);
    }
    
    function showNoResultsMessage(query) {
        document.getElementById('rooms-list').innerHTML = `
            <div class="no-results">
                <h3>😔 No rooms found for "${query}"</h3>
                <p>Try searching for:</p>
                <ul>
                    <li>🏢 City names: "Mumbai", "Chennai", "Bangalore"</li>
                    <li>📍 Areas: "Worli", "Adyar", "Koramangala"</li>
                    <li>🔍 City + Area: "Mumbai Worli", "Chennai Adyar"</li>
                    <li>🏨 Room names: "Tech Park Stay", "Marina Beach Resort"</li>
                    <li>🔍 Partial matches: "Cozy", "Business", "Comfort"</li>
                </ul>
                <button onclick="showAllRooms()" class="show-all-btn">🔄 Show All Rooms</button>
            </div>
        `;
    }
    
    // Location-based filtering
    window.findNearbyRooms = function() {
        const btn = document.getElementById('location-btn');
        btn.innerHTML = '🔄 Getting Location...';
        btn.disabled = true;
        
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                function(position) {
                    userLocation = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    };
                    showDistanceFilter();
                    
                    const rooms = getAllRooms();
                    const nearbyRooms = rooms.filter(room => {
                        const distance = calculateDistance(
                            userLocation.lat, userLocation.lng,
                            room.lat, room.lng
                        );
                        return distance <= 8;
                    });
                    
                    displayRooms(nearbyRooms);
                    document.getElementById('filter-section').style.display = 'block';
                    
                    btn.innerHTML = '📍 Near Me';
                    btn.disabled = false;
                    
                    if (nearbyRooms.length === 0) {
                        document.getElementById('rooms-list').innerHTML = '<p class="no-rooms">No rooms found within 8km. Try searching by city.</p>';
                    }
                },
                function(error) {
                    // Fallback: Show demo nearby rooms
                    showDemoNearbyRooms();
                    btn.innerHTML = '📍 Near Me';
                    btn.disabled = false;
                }
            );
        } else {
            // Fallback: Show demo nearby rooms
            showDemoNearbyRooms();
            btn.innerHTML = '📍 Near Me';
            btn.disabled = false;
        }
    };
    
    // Demo nearby rooms function
    function showDemoNearbyRooms() {
        const rooms = getAllRooms();
        const demoNearbyRooms = rooms.filter(room => room.city === 'Coimbatore' || room.city === 'Delhi');
        displayRooms(demoNearbyRooms);
        document.getElementById('filter-section').innerHTML = '<p>📍 Demo: Showing nearby rooms (Location access denied)</p><button onclick="showAllRooms()" class="clear-filter-btn">❌ Show All Rooms</button>';
        document.getElementById('filter-section').style.display = 'block';
    }
    
    // Demo location setter
    window.setDemoLocation = function(city) {
        const locations = {
            'coimbatore': { lat: 11.0168, lng: 76.9558, name: 'Coimbatore (Your Area)' },
            'delhi': { lat: 28.6139, lng: 77.2090, name: 'Delhi' },
            'mumbai': { lat: 19.0760, lng: 72.8777, name: 'Mumbai' },
            'bangalore': { lat: 12.9716, lng: 77.5946, name: 'Bangalore' }
        };
        
        userLocation = locations[city];
        showDistanceFilter();
        
        const rooms = getAllRooms();
        const nearbyRooms = rooms.filter(room => {
            const distance = calculateDistance(
                userLocation.lat, userLocation.lng,
                room.lat, room.lng
            );
            return distance <= 8;
        });
        
        displayRooms(nearbyRooms);
        document.getElementById('filter-section').innerHTML = `<p>📍 Demo Location: ${userLocation.name} - Showing rooms within 8km</p><button onclick="showAllRooms()" class="clear-filter-btn">❌ Show All Rooms</button>`;
        document.getElementById('filter-section').style.display = 'block';
        
        if (nearbyRooms.length === 0) {
            document.getElementById('rooms-list').innerHTML = `<p class="no-rooms">No rooms found within 8km of ${userLocation.name}. Try another location.</p>`;
        }
    };
    
    window.showAllRooms = function() {
        const rooms = getAllRooms();
        displayRooms(rooms);
        document.getElementById('filter-section').style.display = 'none';
        document.getElementById('search-city').value = '';
        updateResultsCount(rooms.length);
        
        // Clear all filters and hide show all button
        document.getElementById('min-price').value = '';
        document.getElementById('max-price').value = '';
        document.querySelectorAll('.rating-filter').forEach(cb => cb.checked = false);
        document.querySelectorAll('.city-filter').forEach(cb => cb.checked = false);
        document.querySelectorAll('.amenity-filter').forEach(cb => cb.checked = false);
        document.querySelectorAll('.preset-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById('active-filters').style.display = 'none';
        document.getElementById('show-all-rooms-btn').style.display = 'none';
        document.getElementById('filter-status').textContent = '';
        document.getElementById('filter-status').className = 'filter-status';
        
        // Update filter group styles
        document.querySelectorAll('.filter-group').forEach(group => {
            group.classList.remove('has-active-filter');
        });
    };
    
    // Filter Functions
    window.setPriceRange = function(min, max) {
        document.getElementById('min-price').value = min;
        document.getElementById('max-price').value = max;
        
        // Update preset button styles
        document.querySelectorAll('.preset-btn').forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
        
        applyFilters();
    };
    
    window.clearAllFilters = function() {
        // Clear all filter inputs
        document.getElementById('min-price').value = '';
        document.getElementById('max-price').value = '';
        document.querySelectorAll('.rating-filter').forEach(cb => cb.checked = false);
        document.querySelectorAll('.city-filter').forEach(cb => cb.checked = false);
        document.querySelectorAll('.amenity-filter').forEach(cb => cb.checked = false);
        document.querySelectorAll('input[name="distance"]').forEach(rb => rb.checked = false);
        document.querySelector('input[name="distance"][value="8"]').checked = true;
        document.querySelectorAll('.preset-btn').forEach(btn => btn.classList.remove('active'));
        
        // Show all rooms
        const rooms = getAllRooms();
        displayRooms(rooms);
        updateResultsCount(rooms.length);
    };
    
    window.applyFilters = function() {
        showLoadingAnimation();
        
        setTimeout(() => {
            let rooms = getAllRooms();
            
            // Price filter
            const minPrice = parseInt(document.getElementById('min-price').value) || 0;
            const maxPrice = parseInt(document.getElementById('max-price').value) || 999999;
            rooms = rooms.filter(room => room.hourlyRate >= minPrice && room.hourlyRate <= maxPrice);
            
            // Rating filter
            const selectedRatings = Array.from(document.querySelectorAll('.rating-filter:checked')).map(cb => parseFloat(cb.value));
            if (selectedRatings.length > 0) {
                const minRating = Math.min(...selectedRatings);
                rooms = rooms.filter(room => room.rating >= minRating);
            }
            
            // City filter
            const selectedCities = Array.from(document.querySelectorAll('.city-filter:checked')).map(cb => cb.value);
            if (selectedCities.length > 0) {
                rooms = rooms.filter(room => selectedCities.includes(room.city));
            }
            
            // Amenity filter
            const selectedAmenities = Array.from(document.querySelectorAll('.amenity-filter:checked')).map(cb => cb.value);
            if (selectedAmenities.length > 0) {
                rooms = rooms.filter(room => {
                    return selectedAmenities.every(amenity => room.amenities && room.amenities[amenity]);
                });
            }
            
            // Distance filter (only if user location is available)
            if (userLocation) {
                const selectedDistance = document.querySelector('input[name="distance"]:checked')?.value;
                if (selectedDistance) {
                    rooms = rooms.filter(room => {
                        const distance = calculateDistance(userLocation.lat, userLocation.lng, room.lat, room.lng);
                        return distance <= parseInt(selectedDistance);
                    });
                }
            }
            
            displayRooms(rooms);
            updateResultsCount(rooms.length);
            updateFilterStatus();
            showActiveFilters();
            hideLoadingAnimation();
            showFilterNotification(rooms.length);
        }, 600);
    };
    
    window.sortRooms = function() {
        const sortBy = document.getElementById('sort-select').value;
        let rooms = getCurrentDisplayedRooms();
        
        switch(sortBy) {
            case 'price-low':
                rooms.sort((a, b) => a.hourlyRate - b.hourlyRate);
                break;
            case 'price-high':
                rooms.sort((a, b) => b.hourlyRate - a.hourlyRate);
                break;
            case 'rating':
                rooms.sort((a, b) => b.rating - a.rating);
                break;
            case 'distance':
                if (userLocation) {
                    rooms.sort((a, b) => {
                        const distA = calculateDistance(userLocation.lat, userLocation.lng, a.lat, a.lng);
                        const distB = calculateDistance(userLocation.lat, userLocation.lng, b.lat, b.lng);
                        return distA - distB;
                    });
                }
                break;
        }
        
        displayRooms(rooms);
    };
    
    function getCurrentDisplayedRooms() {
        const roomCards = document.querySelectorAll('.room-card');
        const rooms = getAllRooms();
        const displayedRoomNames = Array.from(roomCards).map(card => card.querySelector('h3').textContent);
        return rooms.filter(room => displayedRoomNames.includes(room.name));
    }
    
    function updateResultsCount(count) {
        document.getElementById('results-count').textContent = `Showing ${count} room${count !== 1 ? 's' : ''}`;
    }
    
    function showLoadingAnimation() {
        document.getElementById('loading-overlay').style.display = 'block';
        document.getElementById('rooms-list').style.opacity = '0.5';
    }
    
    function hideLoadingAnimation() {
        document.getElementById('loading-overlay').style.display = 'none';
        document.getElementById('rooms-list').style.opacity = '1';
    }
    
    function updateFilterStatus() {
        const hasFilters = hasActiveFilters();
        const statusEl = document.getElementById('filter-status');
        const showAllBtn = document.getElementById('show-all-rooms-btn');
        
        if (hasFilters) {
            statusEl.textContent = 'Filters applied';
            statusEl.className = 'filter-status active';
            showAllBtn.style.display = 'block';
        } else {
            statusEl.textContent = '';
            statusEl.className = 'filter-status';
            showAllBtn.style.display = 'none';
        }
    }
    
    function hasActiveFilters() {
        const minPrice = document.getElementById('min-price').value;
        const maxPrice = document.getElementById('max-price').value;
        const ratingFilters = document.querySelectorAll('.rating-filter:checked').length;
        const cityFilters = document.querySelectorAll('.city-filter:checked').length;
        const amenityFilters = document.querySelectorAll('.amenity-filter:checked').length;
        
        return minPrice || maxPrice || ratingFilters || cityFilters || amenityFilters;
    }
    
    function showActiveFilters() {
        const activeFiltersEl = document.getElementById('active-filters');
        const filterTagsEl = document.getElementById('filter-tags');
        const tags = [];
        
        // Price tags
        const minPrice = document.getElementById('min-price').value;
        const maxPrice = document.getElementById('max-price').value;
        if (minPrice || maxPrice) {
            tags.push(`💰 Price: ₹${minPrice || '0'} - ₹${maxPrice || '∞'}`);
        }
        
        // Rating tags
        document.querySelectorAll('.rating-filter:checked').forEach(cb => {
            tags.push(`⭐ ${cb.value}+ Rating`);
        });
        
        // City tags
        document.querySelectorAll('.city-filter:checked').forEach(cb => {
            tags.push(`🏢 ${cb.value}`);
        });
        
        // Amenity tags
        document.querySelectorAll('.amenity-filter:checked').forEach(cb => {
            const amenityNames = { wifi: '📶 WiFi', ac: '❄️ AC', food: '🍽️ Food' };
            tags.push(amenityNames[cb.value]);
        });
        
        if (tags.length > 0) {
            filterTagsEl.innerHTML = tags.map(tag => 
                `<span class="filter-tag">${tag} <span class="remove-tag" onclick="removeFilter('${tag}')">×</span></span>`
            ).join('');
            activeFiltersEl.style.display = 'block';
        } else {
            activeFiltersEl.style.display = 'none';
        }
        
        // Update filter group styles
        updateFilterGroupStyles();
    }
    
    function updateFilterGroupStyles() {
        document.querySelectorAll('.filter-group').forEach(group => {
            group.classList.remove('has-active-filter');
        });
        
        if (document.getElementById('min-price').value || document.getElementById('max-price').value) {
            document.querySelector('.filter-group').classList.add('has-active-filter');
        }
        
        if (document.querySelectorAll('.rating-filter:checked').length > 0) {
            document.querySelectorAll('.filter-group')[1].classList.add('has-active-filter');
        }
        
        if (document.querySelectorAll('.city-filter:checked').length > 0) {
            document.querySelectorAll('.filter-group')[3].classList.add('has-active-filter');
        }
        
        if (document.querySelectorAll('.amenity-filter:checked').length > 0) {
            document.querySelectorAll('.filter-group')[4].classList.add('has-active-filter');
        }
    }
    
    function showFilterNotification(count) {
        const notification = document.createElement('div');
        notification.className = 'filter-notification';
        notification.innerHTML = `✅ Found ${count} room${count !== 1 ? 's' : ''}`;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    // Show distance filter when location is available
    function showDistanceFilter() {
        document.getElementById('distance-filter').style.display = 'block';
    }
    
    function calculateDistance(lat1, lng1, lat2, lng2) {
        const R = 6371;
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLng = (lng2 - lng1) * Math.PI / 180;
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                Math.sin(dLng/2) * Math.sin(dLng/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    }
    
    // Photo Gallery Functions
    let currentPhotos = [];
    let currentPhotoIndex = 0;
    
    window.openPhotoGallery = function(photos) {
        currentPhotos = photos;
        currentPhotoIndex = 0;
        
        document.getElementById('photo-gallery-modal').style.display = 'flex';
        updateGalleryImage();
        createThumbnails();
    };
    
    window.closePhotoGallery = function() {
        document.getElementById('photo-gallery-modal').style.display = 'none';
    };
    
    window.nextPhoto = function() {
        currentPhotoIndex = (currentPhotoIndex + 1) % currentPhotos.length;
        updateGalleryImage();
    };
    
    window.prevPhoto = function() {
        currentPhotoIndex = (currentPhotoIndex - 1 + currentPhotos.length) % currentPhotos.length;
        updateGalleryImage();
    };
    
    function updateGalleryImage() {
        const galleryImg = document.getElementById('gallery-image');
        const photoId = currentPhotos[currentPhotoIndex];
        
        // Try to load actual image first
        galleryImg.src = `images/${photoId}.jpg`;
        galleryImg.style.display = 'block';
        
        // Hide placeholder initially
        let placeholderDiv = document.getElementById('gallery-placeholder');
        if (placeholderDiv) placeholderDiv.style.display = 'none';
        
        // Fallback chain: jpg -> png -> gradient
        galleryImg.onerror = function() {
            this.onerror = function() {
                // Final fallback to gradient
                this.style.display = 'none';
                if (!placeholderDiv) {
                    placeholderDiv = document.createElement('div');
                    placeholderDiv.id = 'gallery-placeholder';
                    placeholderDiv.style.cssText = 'width: 80vw; height: 70vh; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; font-size: 24px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);';
                    this.parentNode.insertBefore(placeholderDiv, this);
                }
                placeholderDiv.style.display = 'flex';
                placeholderDiv.style.background = generatePhotoPlaceholder(photoId);
                placeholderDiv.innerHTML = `🏠 Room Photo ${currentPhotoIndex + 1}`;
            };
            this.src = `images/${photoId}.png`;
        };
        
        document.getElementById('photo-current').textContent = currentPhotoIndex + 1;
        document.getElementById('photo-total').textContent = currentPhotos.length;
        
        // Update thumbnail active state
        document.querySelectorAll('.photo-thumbnail').forEach((thumb, index) => {
            thumb.classList.toggle('active', index === currentPhotoIndex);
        });
    }
    
    function createThumbnails() {
        const thumbnailsContainer = document.getElementById('photo-thumbnails');
        thumbnailsContainer.innerHTML = '';
        
        currentPhotos.forEach((photo, index) => {
            const thumbnail = document.createElement('img');
            thumbnail.src = `images/${photo}.jpg`;
            thumbnail.className = 'photo-thumbnail';
            thumbnail.onclick = () => {
                currentPhotoIndex = index;
                updateGalleryImage();
            };
            
            // Fallback for thumbnails: jpg -> png -> gradient div
            thumbnail.onerror = function() {
                this.onerror = function() {
                    // Replace with gradient div
                    const div = document.createElement('div');
                    div.className = 'photo-thumbnail';
                    div.style.cssText = 'width: 60px; height: 60px; border-radius: 4px; cursor: pointer; border: 2px solid transparent; transition: border-color 0.3s; display: flex; align-items: center; justify-content: center; color: white; font-size: 10px; font-weight: bold;';
                    div.style.background = generatePhotoPlaceholder(photo);
                    div.innerHTML = `${index + 1}`;
                    div.onclick = () => {
                        currentPhotoIndex = index;
                        updateGalleryImage();
                    };
                    this.parentNode.replaceChild(div, this);
                };
                this.src = `images/${photo}.png`;
            };
            
            thumbnailsContainer.appendChild(thumbnail);
        });
    }
    
    // Close modal when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.id === 'photo-gallery-modal') {
            closePhotoGallery();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (document.getElementById('photo-gallery-modal').style.display === 'flex') {
            if (e.key === 'ArrowRight') nextPhoto();
            if (e.key === 'ArrowLeft') prevPhoto();
            if (e.key === 'Escape') closePhotoGallery();
        }
    });

    // Booking type toggle
    const bookingTypeRadios = document.querySelectorAll('input[name="booking-type"]');
    bookingTypeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'hourly') {
                document.getElementById('hourly-options').style.display = 'block';
                document.getElementById('family-options').style.display = 'none';
            } else {
                document.getElementById('hourly-options').style.display = 'none';
                document.getElementById('family-options').style.display = 'block';
            }
        });
    });
    
    // Hours input change
    const hoursInput = document.getElementById('hours');
    if (hoursInput) {
        hoursInput.addEventListener('input', function() {
            const hourlyRate = selectedRoom ? selectedRoom.hourlyRate : 200;
            document.getElementById('hourly-price').textContent = this.value * hourlyRate;
        });
    }
});

function confirmBooking() {
    const bookingType = document.querySelector('input[name="booking-type"]:checked').value;
    const hours = bookingType === 'hourly' ? document.getElementById('hours').value : selectedRoom.familyPack.duration;
    const price = bookingType === 'hourly' ? 
        document.getElementById('hourly-price').textContent : 
        document.getElementById('family-price').textContent;
    
    const now = new Date();
    
    const bookingData = {
        bookingId: 'MS' + Date.now(),
        roomId: selectedRoom.id,
        name: document.getElementById('room-name').textContent,
        address: document.getElementById('room-address').textContent,
        city: document.getElementById('room-city').textContent,
        type: bookingType,
        hours: hours,
        price: price,
        userEmail: localStorage.getItem('userEmail') || 'guest@demo.com',
        createdAt: now.toISOString()
    };

    // Save booking
    let bookings = JSON.parse(localStorage.getItem('allBookings') || '[]');
    bookings.push(bookingData);
    localStorage.setItem('allBookings', JSON.stringify(bookings));

    // Add room coordinates to booking data
    bookingData.lat = selectedRoom.lat;
    bookingData.lng = selectedRoom.lng;
    
    const queryParams = new URLSearchParams(bookingData).toString();
    window.location.href = `confirmation.html?${queryParams}`;
}