const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'travel.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        
        db.serialize(() => {
            // 1. USERS
            db.run(`CREATE TABLE IF NOT EXISTS users (
                user_id INTEGER PRIMARY KEY AUTOINCREMENT,
                full_name TEXT,
                email TEXT UNIQUE,
                phone_number TEXT,
                password_hash TEXT,
                email_verified INTEGER DEFAULT 0,
                verificationToken TEXT,
                profile_photo TEXT,
                account_created_date DATETIME DEFAULT CURRENT_TIMESTAMP,
                last_login DATETIME
            )`);

            // 2. LOCATIONS
            db.run(`CREATE TABLE IF NOT EXISTS locations (
                location_id INTEGER PRIMARY KEY AUTOINCREMENT,
                country TEXT,
                state TEXT,
                city TEXT,
                airport_code TEXT,
                railway_station TEXT,
                bus_terminal TEXT,
                tourist_category TEXT
            )`);

            // 3. DESTINATIONS
            db.run(`CREATE TABLE IF NOT EXISTS destinations (
                destination_id INTEGER PRIMARY KEY AUTOINCREMENT,
                destination_name TEXT,
                location_id INTEGER,
                description TEXT,
                best_season TEXT,
                famous_attractions TEXT,
                local_festivals TEXT,
                FOREIGN KEY (location_id) REFERENCES locations(location_id)
            )`);

            // 4. TRANSPORT_PROVIDERS
            db.run(`CREATE TABLE IF NOT EXISTS transport_providers (
                provider_id INTEGER PRIMARY KEY AUTOINCREMENT,
                provider_name TEXT,
                transport_type TEXT,
                provider_code TEXT
            )`);

            // 5. TRANSPORT_ROUTES
            db.run(`CREATE TABLE IF NOT EXISTS transport_routes (
                route_id INTEGER PRIMARY KEY AUTOINCREMENT,
                transport_type TEXT,
                source_location INTEGER,
                destination_location INTEGER,
                provider_id INTEGER,
                departure_time TEXT,
                arrival_time TEXT,
                available_seats INTEGER,
                base_price REAL,
                FOREIGN KEY (source_location) REFERENCES locations(location_id),
                FOREIGN KEY (destination_location) REFERENCES locations(location_id),
                FOREIGN KEY (provider_id) REFERENCES transport_providers(provider_id)
            )`);

            // 6. BOOKINGS
            db.run(`CREATE TABLE IF NOT EXISTS bookings (
                booking_id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER,
                transport_type TEXT,
                route_id INTEGER,
                provider_id INTEGER,
                booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
                travel_date TEXT,
                number_of_passengers INTEGER,
                booking_status TEXT,
                total_price REAL,
                FOREIGN KEY (user_id) REFERENCES users(user_id),
                FOREIGN KEY (route_id) REFERENCES transport_routes(route_id),
                FOREIGN KEY (provider_id) REFERENCES transport_providers(provider_id)
            )`);

            // 7. PASSENGERS
            db.run(`CREATE TABLE IF NOT EXISTS passengers (
                passenger_id INTEGER PRIMARY KEY AUTOINCREMENT,
                booking_id INTEGER,
                passenger_name TEXT,
                age INTEGER,
                gender TEXT,
                seat_preference TEXT,
                seat_number TEXT,
                FOREIGN KEY (booking_id) REFERENCES bookings(booking_id)
            )`);

            // 8. PAYMENTS
            db.run(`CREATE TABLE IF NOT EXISTS payments (
                payment_id INTEGER PRIMARY KEY AUTOINCREMENT,
                booking_id INTEGER,
                payment_method TEXT,
                transaction_id TEXT,
                payment_status TEXT,
                payment_date DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (booking_id) REFERENCES bookings(booking_id)
            )`);

            // 9. RECEIPTS
            db.run(`CREATE TABLE IF NOT EXISTS receipts (
                receipt_id INTEGER PRIMARY KEY AUTOINCREMENT,
                booking_id INTEGER,
                receipt_number TEXT UNIQUE,
                issue_date DATETIME DEFAULT CURRENT_TIMESTAMP,
                tax_amount REAL,
                service_fee REAL,
                total_paid REAL,
                FOREIGN KEY (booking_id) REFERENCES bookings(booking_id)
            )`);

            // 10. ACCOMMODATIONS
            db.run(`CREATE TABLE IF NOT EXISTS accommodations (
                accommodation_id INTEGER PRIMARY KEY AUTOINCREMENT,
                hotel_name TEXT,
                location_id INTEGER,
                room_type TEXT,
                price_per_night REAL,
                amenities TEXT,
                availability_status TEXT,
                FOREIGN KEY (location_id) REFERENCES locations(location_id)
            )`);

            // 11. ACCOMMODATION_BOOKINGS
            db.run(`CREATE TABLE IF NOT EXISTS accommodation_bookings (
                hotel_booking_id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER,
                accommodation_id INTEGER,
                checkin_date TEXT,
                checkout_date TEXT,
                number_of_guests INTEGER,
                total_price REAL,
                FOREIGN KEY (user_id) REFERENCES users(user_id),
                FOREIGN KEY (accommodation_id) REFERENCES accommodations(accommodation_id)
            )`);

            // 12. ITINERARIES
            db.run(`CREATE TABLE IF NOT EXISTS itineraries (
                itinerary_id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER,
                destination TEXT,
                day_plan TEXT,
                activities TEXT,
                local_transport TEXT,
                accommodation_details TEXT,
                FOREIGN KEY (user_id) REFERENCES users(user_id)
            )`);

            // 13. CHATBOT_LOGS
            db.run(`CREATE TABLE IF NOT EXISTS chatbot_logs (
                chat_id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER,
                user_message TEXT,
                bot_response TEXT,
                timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(user_id)
            )`);

            // 14. SEARCH_LOGS
            db.run(`CREATE TABLE IF NOT EXISTS search_logs (
                search_id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER,
                search_query TEXT,
                search_type TEXT,
                timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(user_id)
            )`);

            // SEED DATABASE ON INITIALIZATION IF EMPTY
            db.get('SELECT COUNT(*) as count FROM locations', (err, row) => {
                 if (row && row.count === 0) {
                     seedDatabase();
                 }
            });
        });
    }
});

function seedDatabase() {
    console.log('Seeding relational database...');
    
    // Locs
    const locations = [
        [1, 'France', 'Ile-de-France', 'Paris', 'CDG', 'Gare du Nord', 'Gallieni', 'International'],
        [2, 'UAE', 'Dubai', 'Dubai', 'DXB', 'N/A', 'Al Ghubaiba', 'International'],
        [3, 'Japan', 'Tokyo', 'Tokyo', 'HND', 'Tokyo Station', 'Shinjuku', 'International'],
        [4, 'India', 'Goa', 'Goa', 'GOI', 'Madgaon', 'Panaji Bus Stand', 'National'],
        [5, 'India', 'Delhi', 'Delhi', 'DEL', 'New Delhi Railway Station', 'ISBT Kashmiri Gate', 'National']
    ];

    const insertLoc = db.prepare(`INSERT INTO locations (location_id, country, state, city, airport_code, railway_station, bus_terminal, tourist_category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
    locations.forEach(l => insertLoc.run(...l));
    insertLoc.finalize();

    // Dests
    const dests = [
        [1, 1, 'Romantic City of Lights', 'Spring (April-June)', 'Eiffel Tower, Louvre', 'Bastille Day'],
        [2, 2, 'Luxury and Adventure', 'Winter (Nov-March)', 'Burj Khalifa, Desert Safari', 'Dubai Shopping Fest'],
        [3, 3, 'High-Tech meets Tradition', 'Spring (Cherry Blossoms)', 'Shibuya, Senso-ji', 'Matsuri Festivals'],
        [4, 4, 'Beaches and Nightlife', 'Winter (Nov-Feb)', 'Baga Beach, Fort Aguada', 'Goa Carnival'],
        [5, 5, 'Historical Capital', 'Winter', 'Red Fort, India Gate', 'Diwali']
    ];
    
    // (destination_id, location_id, description, best_season, famous_attractions, local_festivals)
    const insertDest = db.prepare(`INSERT INTO destinations (destination_id, location_id, description, best_season, famous_attractions, local_festivals) VALUES (?, ?, ?, ?, ?, ?)`);
    dests.forEach(d => insertDest.run(...d));
    insertDest.finalize();

    // Providers
    const provs = [
        [1, 'Air India', 'Flight', 'AI'],
        [2, 'Indigo', 'Flight', '6E'],
        [3, 'Rajdhani Express', 'Train', 'RAJ'],
        [4, 'Orange Travels', 'Bus', 'ORG'],
        [5, 'Emirates', 'Flight', 'EK']
    ];
    
    const insertProv = db.prepare(`INSERT INTO transport_providers (provider_id, provider_name, transport_type, provider_code) VALUES (?, ?, ?, ?)`);
    provs.forEach(p => insertProv.run(...p));
    insertProv.finalize();

    // Routes: Delhi(5) -> Dubai(2) OR Delhi(5) -> Goa(4)
    const routes = [
        [1, 'Flight', 5, 2, 5, '08:00', '10:30', 200, 450.00], // Delhi -> Dubai via Emirates
        [2, 'Flight', 5, 4, 2, '14:00', '16:30', 150, 100.00], // Delhi -> Goa via Indigo
        [3, 'Train', 5, 4, 3, '20:00', '08:00', 300, 30.00],   // Delhi -> Goa via Rajdhani
        [4, 'Bus', 5, 4, 4, '22:00', '12:00', 40, 15.00]       // Delhi -> Goa via Orange
    ];
    
    const insertRoute = db.prepare(`INSERT INTO transport_routes (route_id, transport_type, source_location, destination_location, provider_id, departure_time, arrival_time, available_seats, base_price) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    routes.forEach(r => insertRoute.run(...r));
    insertRoute.finalize();

    // Accommodations
    const hotels = [
        [1, 'Burj Al Arab', 2, 'Luxury Suite', 1500.00, 'Pool, Spa, WiFi', 'Available'],
        [2, 'Taj Exotica', 4, 'Resort Room', 200.00, 'Beachfront, WiFi', 'Available'],
        [3, 'Budget Inn', 1, 'Standard Hotel', 50.00, 'WiFi', 'Available']
    ];
    const insertHotel = db.prepare(`INSERT INTO accommodations (accommodation_id, hotel_name, location_id, room_type, price_per_night, amenities, availability_status) VALUES (?, ?, ?, ?, ?, ?, ?)`);
    hotels.forEach(h => insertHotel.run(...h));
    insertHotel.finalize();

    console.log('Seeded database with initial travel ecosystem!');
}

module.exports = db;
