let map, selectedRoom, rooms = [];

async function fetchRooms(city = '') {
    const response = await fetch(`/api/rooms?city=${city}`);
    return await response.json();
}

function initMap() {
    map = new google.maps.Map(document.getElementById('map'), {
        zoom: 6,
        center: { lat: 20.5937, lng: 78.9629 }
    });
    
    rooms.forEach(room => {
        const marker = new google.maps.Marker({
            position: { lat: room.lat, lng: room.lng },
            map: map,
            title: room.name
        });
        
        const infoWindow = new google.maps.InfoWindow({
            content: `<div><h4>${room.name}</h4><p>${room.address}</p><p>₹${room.hourlyRate}/hour</p></div>`
        });
        
        marker.addListener('click', () => {
            infoWindow.open(map, marker);
        });
    });
}

function initBookingMap() {
    const urlParams = new URLSearchParams(window.location.search);
    const roomName = decodeURIComponent(urlParams.get('room'));
    const lat = parseFloat(urlParams.get('lat'));
    const lng = parseFloat(urlParams.get('lng'));
    
    selectedRoom = rooms.find(room => room.name === roomName);
    
    if (selectedRoom) {
        document.getElementById('room-name').textContent = selectedRoom.name;
        document.getElementById('room-address').textContent = selectedRoom.address;
        document.getElementById('room-city').textContent = selectedRoom.city;
        document.getElementById('hourly-price').textContent = selectedRoom.hourlyRate;
        document.getElementById('family-price').textContent = selectedRoom.familyPack.price;
        document.getElementById('stay-duration').textContent = selectedRoom.familyPack.duration;
        
        if (document.getElementById('booking-map')) {
            const bookingMap = new google.maps.Map(document.getElementById('booking-map'), {
                zoom: 15,
                center: { lat: lat, lng: lng }
            });
            
            new google.maps.Marker({
                position: { lat: lat, lng: lng },
                map: bookingMap,
                title: selectedRoom.name
            });
        }
    }
}

document.addEventListener("DOMContentLoaded", async function () {

    // Load rooms on homepage
    if (document.getElementById("rooms-list")) {
        rooms = await fetchRooms();
        displayRooms(rooms);
    }
    
    // Initialize booking page
    if (document.getElementById("room-name")) {
        rooms = await fetchRooms();
        initBookingMap();
    }
    
    function displayRooms(roomList) {
        document.getElementById("rooms-list").innerHTML = "";
        roomList.forEach(room => {
            document.getElementById("rooms-list").innerHTML += `
                <div class="room-card">
                    <h3>${room.name}</h3>
                    <p>📍 ${room.city}</p>
                    <p class="room-price">₹${room.hourlyRate}/hour</p>
                    <p>⭐ ${room.rating}/5</p>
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

    // Search functionality
    window.searchRooms = async function () {
        const query = document.getElementById("search-city").value;
        const filteredRooms = await fetchRooms(query);
        displayRooms(filteredRooms);
        
        // Update map markers
        if (map) {
            map = new google.maps.Map(document.getElementById('map'), {
                zoom: 6,
                center: { lat: 20.5937, lng: 78.9629 }
            });
            
            filteredRooms.forEach(room => {
                const marker = new google.maps.Marker({
                    position: { lat: room.lat, lng: room.lng },
                    map: map,
                    title: room.name
                });
                
                const infoWindow = new google.maps.InfoWindow({
                    content: `<div><h4>${room.name}</h4><p>${room.address}</p><p>₹${room.hourlyRate}/hour</p></div>`
                });
                
                marker.addListener('click', () => {
                    infoWindow.open(map, marker);
                });
            });
        }
    };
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

async function confirmBooking() {
    const bookingType = document.querySelector('input[name="booking-type"]:checked').value;
    const hours = bookingType === 'hourly' ? document.getElementById('hours').value : selectedRoom.familyPack.duration;
    const price = bookingType === 'hourly' ? 
        document.getElementById('hourly-price').textContent : 
        document.getElementById('family-price').textContent;
    
    const bookingData = {
        roomId: selectedRoom.id,
        name: document.getElementById('room-name').textContent,
        address: document.getElementById('room-address').textContent,
        city: document.getElementById('room-city').textContent,
        type: bookingType,
        hours: hours,
        price: price
    };

    const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
    });
    
    const result = await response.json();
    const queryParams = new URLSearchParams({...bookingData, bookingId: result.bookingId}).toString();
    window.location.href = `confirmation.html?${queryParams}`;
}
