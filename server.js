const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static('.'));

let bookings = [];
let rooms = [
    { id: 1, name: "Cozy Stay Chennai", city: "Chennai", lat: 13.0827, lng: 80.2707, hourlyRate: 200, familyPack: { price: 3000, duration: 24 }, address: "123 MG Road, T.Nagar, Chennai", rating: 4.5 },
    { id: 2, name: "Urban Hostel Bangalore", city: "Bangalore", lat: 12.9716, lng: 77.5946, hourlyRate: 250, familyPack: { price: 3500, duration: 24 }, address: "456 Brigade Road, Bangalore", rating: 4.2 },
    { id: 3, name: "Budget Inn Mumbai", city: "Mumbai", lat: 19.0760, lng: 72.8777, hourlyRate: 300, familyPack: { price: 4000, duration: 24 }, address: "789 Linking Road, Bandra, Mumbai", rating: 4.0 },
    { id: 4, name: "Comfort Lodge Delhi", city: "Delhi", lat: 28.6139, lng: 77.2090, hourlyRate: 280, familyPack: { price: 3800, duration: 24 }, address: "321 CP, New Delhi", rating: 4.3 }
];

app.get('/api/rooms', (req, res) => {
    const { city } = req.query;
    const filteredRooms = city ? rooms.filter(r => r.city.toLowerCase().includes(city.toLowerCase())) : rooms;
    res.json(filteredRooms);
});

app.post('/api/bookings', (req, res) => {
    const booking = {
        id: Date.now(),
        ...req.body,
        createdAt: new Date()
    };
    bookings.push(booking);
    res.json({ success: true, bookingId: booking.id });
});

app.get('/api/bookings/:id', (req, res) => {
    const booking = bookings.find(b => b.id == req.params.id);
    res.json(booking || { error: 'Not found' });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));