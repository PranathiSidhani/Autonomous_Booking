const express = require("express");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const crypto = require("crypto");
const path = require("path");
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = "your_super_secret_key_change_in_production";

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// Email Setup (Ethereal)
let transporter;
nodemailer.createTestAccount((err, account) => {
  if (err) {
    console.error("Failed to create a testing account. " + err.message);
    return process.exit(1);
  }
  transporter = nodemailer.createTransport({
    host: account.smtp.host,
    port: account.smtp.port,
    secure: account.smtp.secure,
    auth: {
      user: account.user,
      pass: account.pass,
    },
  });
  console.log("--- Ethereal Email Ready ---");
  console.log(
    "Check the terminal when signing up to see the verification link!",
  );
});

// -----------------------------------------
// AUTHENTICATION APIs
// -----------------------------------------

// Sign Up
app.post("/api/auth/signup", async (req, res) => {
  const { name, email, password } = req.body;

  if (!email || !password || !name) {
    return res
      .status(400)
      .json({ error: "Name, email, and password are required" });
  }

  // Check if user exists
  db.get(
    "SELECT email FROM users WHERE email = ?",
    [email],
    async (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      if (row)
        return res.status(400).json({ error: "Email already registered" });

      try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const verificationToken = crypto.randomBytes(32).toString("hex");

        db.run(
          "INSERT INTO users (full_name, email, password_hash, email_verified, verificationToken) VALUES (?, ?, ?, ?, ?)",
          [name, email, hashedPassword, 0, verificationToken],
          function (err) {
            if (err) {
              console.error("User insertion error:", err);
              return res
                .status(500)
                .json({ error: "Failed to create user: " + err.message });
            }

            const verificationUrl = `http://localhost:${PORT}/api/auth/verify/${verificationToken}`;

            console.log("--------------------------------------------------");
            console.log("NEW USER REGISTRATION: ", email);
            console.log("DIRECT VERIFICATION LINK: ", verificationUrl);
            console.log("--------------------------------------------------");

            // Send Email
            const message = {
              from: "Sender Name <sender@example.com>",
              to: email,
              subject: "Verify your Travel Booking Account",
              html: `<p>Hello ${name},</p>
                               <p>Thank you for signing up! Please verify your email by clicking the link below:</p>
                               <a href="${verificationUrl}">Verify Email</a>`,
            };

            if (!transporter) {
              return res.status(201).json({
                message:
                  "User created. Please check your terminal for the verification link.",
              });
            }

            transporter.sendMail(message, (err, info) => {
              if (err) {
                console.log("Ethereal Error: " + err.message);
                return res.status(201).json({
                  message:
                    "User created. Please check your terminal for the verification link.",
                });
              }

              console.log(
                "Ethereal Preview URL: %s",
                nodemailer.getTestMessageUrl(info),
              );
              console.log("--------------------------------------------------");

              res.status(201).json({
                message:
                  "User created. Please check your terminal/email to verify.",
              });
            });
          },
        );
      } catch (error) {
        res.status(500).json({ error: "Server error" });
      }
    },
  );
});

// Verify Email Route
app.get("/api/auth/verify/:token", (req, res) => {
  const { token } = req.params;

  db.get(
    "SELECT user_id FROM users WHERE verificationToken = ?",
    [token],
    (err, user) => {
      if (err) return res.status(500).send("Server Error");
      if (!user)
        return res.status(400).send("Invalid or expired verification token");

      db.run(
        "UPDATE users SET email_verified = 1, verificationToken = NULL WHERE user_id = ?",
        [user.user_id],
        (err) => {
          if (err) return res.status(500).send("Failed to verify user");

          res.send(`
                <html>
                <body style="text-align: center; padding: 50px; font-family: sans-serif; background: #0f172a; color: white;">
                    <h1 style="color: #10b981;">Email Verified Successfully!</h1>
                    <p>You may now close this tab and log in to the application.</p>
                </body>
                </html>
            `);
        },
      );
    },
  );
});

// Login
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  db.get("SELECT * FROM users WHERE email = ?", [email], async (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user)
      return res.status(400).json({ error: "Invalid email or password" });

    if (!user.email_verified) {
      return res.status(403).json({
        error:
          "Please verify your email address before logging in. Check your terminal for the link if this is a test environment.",
      });
    }

    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword)
      return res.status(400).json({ error: "Invalid email or password" });

    // Update last login
    db.run(
      "UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE user_id = ?",
      [user.user_id],
    );

    const token = jwt.sign(
      { id: user.user_id, name: user.full_name, email: user.email },
      JWT_SECRET,
      { expiresIn: "24h" },
    );

    res.json({ message: "Logged in successfully", token });
  });
});

// Get Current User
app.get("/api/auth/me", authenticateToken, (req, res) => {
  db.get(
    "SELECT user_id, full_name as name, email, phone_number, profile_photo, account_created_date, last_login FROM users WHERE user_id = ?",
    [req.user.id],
    (err, user) => {
      if (err || !user)
        return res.status(404).json({ error: "User not found" });
      res.json({ user });
    },
  );
});

// Update Profile
app.put("/api/auth/profile", authenticateToken, (req, res) => {
  const { name, phone_number } = req.body;
  db.run(
    "UPDATE users SET full_name = ?, phone_number = ? WHERE user_id = ?",
    [name, phone_number, req.user.id],
    function (err) {
      if (err)
        return res.status(500).json({ error: "Failed to update profile" });
      res.json({ message: "Profile updated successfully" });
    },
  );
});

// Change Password
app.put("/api/auth/password", authenticateToken, async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  db.get(
    "SELECT password_hash FROM users WHERE user_id = ?",
    [req.user.id],
    async (err, user) => {
      if (err || !user)
        return res.status(404).json({ error: "User not found" });

      const validPassword = await bcrypt.compare(
        currentPassword,
        user.password_hash,
      );
      if (!validPassword)
        return res.status(400).json({ error: "Incorrect current password" });

      const hashedPassword = await bcrypt.hash(newPassword, 10);
      db.run(
        "UPDATE users SET password_hash = ? WHERE user_id = ?",
        [hashedPassword, req.user.id],
        function (err) {
          if (err)
            return res.status(500).json({ error: "Failed to update password" });
          res.json({ message: "Password changed successfully" });
        },
      );
    },
  );
});

// -----------------------------------------
// BOOKINGS APIs
// -----------------------------------------

app.get("/api/routes", (req, res) => {
  // Basic route fetching bridging locations to routes
  const query = `
        SELECT r.route_id, r.transport_type, r.departure_time, r.arrival_time, r.base_price, r.available_seats,
               p.provider_name, src.city as source_city, dst.city as dest_city
        FROM transport_routes r
        JOIN transport_providers p ON r.provider_id = p.provider_id
        JOIN locations src ON r.source_location = src.location_id
        JOIN locations dst ON r.destination_location = dst.location_id
    `;
  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ routes: rows });
  });
});

app.post("/api/bookings", authenticateToken, (req, res) => {
  const userId = req.user.id;
  const {
    transportType,
    provider,
    source,
    destination,
    departure,
    passengers,
    seat,
    pName,
    pAge,
    pGender,
    totalPrice,
    itinerary,
  } = req.body;

  // Simulate looking up routing info (in real app, route_id would be sent from frontend)
  // Here we'll just insert into bookings and set route_id to 1 (mock)
  const routeId = 1;
  const providerId = 1;

  db.serialize(() => {
    db.run("BEGIN TRANSACTION");

    let bookingId;

    // 1. BOOKINGS table
    db.run(
      `INSERT INTO bookings (user_id, transport_type, route_id, provider_id, travel_date, number_of_passengers, booking_status, total_price) 
             VALUES (?, ?, ?, ?, ?, ?, 'Confirmed', ?)`,
      [
        userId,
        transportType,
        routeId,
        providerId,
        departure,
        passengers || 1,
        totalPrice,
      ],
      function (err) {
        if (err) {
          db.run("ROLLBACK");
          return res.status(500).json({ error: "Failed to save booking" });
        }
        bookingId = this.lastID;

        // 2. PASSENGERS table
        // Enforce Age > 40 seat constraint here logic-wise:
        let assignedSeat = seat;
        if (
          assignedSeat === "Upper" &&
          parseInt(pAge) > 40 &&
          (transportType === "Train" || transportType === "Bus")
        ) {
          assignedSeat = "Lower (Age Override)";
        }

        db.run(
          `INSERT INTO passengers (booking_id, passenger_name, age, gender, seat_preference, seat_number) VALUES (?, ?, ?, ?, ?, ?)`,
          [bookingId, pName, pAge, pGender, seat, assignedSeat],
          function (err) {
            if (err) {
              db.run("ROLLBACK");
              return res
                .status(500)
                .json({ error: "Passenger err: " + err.message });
            }

            // 3. PAYMENTS table
            const txId = "TXN-" + Math.floor(Math.random() * 1000000);
            db.run(
              `INSERT INTO payments (booking_id, payment_method, transaction_id, payment_status) VALUES (?, 'Online', ?, 'Success')`,
              [bookingId, txId],
              function (err) {
                if (err) {
                  db.run("ROLLBACK");
                  return res
                    .status(500)
                    .json({ error: "Payment err: " + err.message });
                }

                // 4. RECEIPTS table
                const recNum = "REC-" + Math.floor(Math.random() * 100000);
                const tax = 32.5;
                const fee = 0.0;
                db.run(
                  `INSERT INTO receipts (booking_id, receipt_number, tax_amount, service_fee, total_paid) VALUES (?, ?, ?, ?, ?)`,
                  [bookingId, recNum, tax, fee, totalPrice],
                  function (err) {
                    if (err) {
                      db.run("ROLLBACK");
                      return res
                        .status(500)
                        .json({ error: "Receipt err: " + err.message });
                    }

                    // 5. ITINERARIES table
                    db.run(
                      `INSERT INTO itineraries (user_id, destination, day_plan, accommodation_details) VALUES (?, ?, ?, ?)`,
                      [userId, destination, itinerary, "Pending"],
                      function (err) {
                        if (err) {
                          db.run("ROLLBACK");
                          return res
                            .status(500)
                            .json({ error: "Itin err: " + err.message });
                        }

                        db.run("COMMIT");
                        res.status(201).json({
                          message: "Booking thoroughly saved relationally!",
                          bookingId,
                        });
                      },
                    );
                  },
                );
              },
            );
          },
        );
      },
    );
  });
});

app.get("/api/bookings", authenticateToken, (req, res) => {
  const userId = req.user.id;
  // Map backend rows BACK to frontend expectations for seamless UI reload
  db.all(
    `
        SELECT b.booking_id, b.transport_type as transportType, b.travel_date as departure, b.booking_status as status,
               loc.city as destination, loc_s.city as source, p.provider_name as provider
        FROM bookings b
        LEFT JOIN transport_routes r ON b.route_id = r.route_id
        LEFT JOIN locations loc ON r.destination_location = loc.location_id
        LEFT JOIN locations loc_s ON r.source_location = loc_s.location_id
        LEFT JOIN transport_providers p ON b.provider_id = p.provider_id
        WHERE b.user_id = ? ORDER BY b.booking_date DESC
    `,
    [userId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ bookings: rows });
    },
  );
});

app.post("/api/accommodations", authenticateToken, (req, res) => {
  const userId = req.user.id;
  const { location, checkin, checkout, guests, roomType } = req.body;

  db.get(
    "SELECT accommodation_id, price_per_night FROM accommodations a JOIN locations l ON a.location_id = l.location_id WHERE l.city LIKE ? LIMIT 1",
    [`%${location}%`],
    (err, acc) => {
      if (err || !acc)
        return res
          .status(400)
          .json({ error: "No accommodations found for this location" });

      db.run(
        `INSERT INTO accommodation_bookings (user_id, accommodation_id, checkin_date, checkout_date, number_of_guests, total_price) 
             VALUES (?, ?, ?, ?, ?, ?)`,
        [
          userId,
          acc.accommodation_id,
          checkin,
          checkout,
          guests || 1,
          acc.price_per_night * 1,
        ],
        function (err) {
          if (err)
            return res
              .status(500)
              .json({ error: "Failed to save accommodation booking" });
          res.status(201).json({
            message: "Accommodation booked successfully",
            bookingId: this.lastID,
          });
        },
      );
    },
  );
});

app.get("/api/accommodations", authenticateToken, (req, res) => {
  const userId = req.user.id;
  db.all(
    "SELECT b.*, a.hotel_name FROM accommodation_bookings b JOIN accommodations a ON b.accommodation_id = a.accommodation_id WHERE b.user_id = ? ORDER BY b.hotel_booking_id DESC",
    [userId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ bookings: rows });
    },
  );
});

// Itineraries API
app.get("/api/user/itineraries", authenticateToken, (req, res) => {
  db.all(
    "SELECT * FROM itineraries WHERE user_id = ? ORDER BY itinerary_id DESC",
    [req.user.id],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ itineraries: rows });
    },
  );
});

app.put("/api/user/itineraries/:id", authenticateToken, (req, res) => {
  const { day_plan } = req.body;
  db.run(
    "UPDATE itineraries SET day_plan = ? WHERE itinerary_id = ? AND user_id = ?",
    [day_plan, req.params.id, req.user.id],
    function (err) {
      if (err)
        return res.status(500).json({ error: "Failed to update itinerary" });
      res.json({ message: "Itinerary updated" });
    },
  );
});

// -----------------------------------------
// CHATBOT API
// -----------------------------------------
app.post("/api/chat", authenticateToken, (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: "Message required" });

  db.run(
    "INSERT INTO chatbot_logs (user_id, user_message, bot_response) VALUES (?, ?, ?)",
    [req.user.id, message, "Pending"],
  );

  const lower = message.toLowerCase();

  if (
    lower.includes("book") ||
    lower.includes("flight") ||
    lower.includes("train") ||
    lower.includes("bus")
  ) {
    const toMatch = lower.match(/(?:to|for)\s+([a-zA-Z\s]+)/);
    const dest = toMatch ? toMatch[1].trim() : "Dubai";
    let tType = "Flight";
    if (lower.includes("train")) tType = "Train";
    if (lower.includes("bus")) tType = "Bus";

    db.get(
      "SELECT p.provider_name, r.base_price FROM transport_routes r JOIN transport_providers p ON r.provider_id = p.provider_id JOIN locations dst ON r.destination_location = dst.location_id WHERE LOWER(dst.city) LIKE ? AND LOWER(r.transport_type) = ? LIMIT 1",
      [`%${dest.toLowerCase()}%`, tType.toLowerCase()],
      (err, row) => {
        const reply = row
          ? `Got it! I found a ${tType} to ${dest} via ${row.provider_name} starting at $${row.base_price}. I'm opening the booking form for you now to complete the details.`
          : `Got it! I can help you book a ${tType} to ${dest}. I'm opening the booking form for you now to complete the details.`;

        db.run(
          "UPDATE chatbot_logs SET bot_response = ? WHERE chat_id = (SELECT MAX(chat_id) FROM chatbot_logs WHERE user_id = ?)",
          [reply, req.user.id],
        );

        return res.json({
          reply: reply,
          action: "book_transport",
          params: { destination: dest, transportType: tType },
        });
      },
    );
    return;
  }

  if (
    lower.includes("suggest") ||
    lower.includes("recommend") ||
    lower.includes("where")
  ) {
    db.all(
      "SELECT d.destination_name FROM destinations d LIMIT 3",
      [],
      (err, rows) => {
        let places =
          rows && rows.length > 0
            ? rows.map((r) => r.destination_name).join(", ")
            : "Paris, Dubai, or Goa";
        const reply = `I recommend ${places}. Let me know if you want to book a trip to any of these!`;
        db.run(
          "UPDATE chatbot_logs SET bot_response = ? WHERE chat_id = (SELECT MAX(chat_id) FROM chatbot_logs WHERE user_id = ?)",
          [reply, req.user.id],
        );

        return res.json({
          reply: reply,
          action: "none",
        });
      },
    );
    return;
  }

  const defaultReply =
    "I'm here to help! Try asking me to 'Book a flight to Paris' or 'Suggest places to visit'.";
  db.run(
    "UPDATE chatbot_logs SET bot_response = ? WHERE chat_id = (SELECT MAX(chat_id) FROM chatbot_logs WHERE user_id = ?)",
    [defaultReply, req.user.id],
  );
  res.json({
    reply: defaultReply,
    action: "none",
  });
});

// -----------------------------------------
// Search API (powers the global search dynamically)
app.get("/api/search", (req, res) => {
  const query = req.query.q ? `%${req.query.q.toLowerCase()}%` : "%%";

  // Search Locations & Destinations
  const sql = `
        SELECT l.city as name, l.tourist_category as type, l.country, l.location_id,
               d.famous_attractions as attractions, d.local_festivals as activities, d.best_season as seasons, d.description
        FROM locations l
        LEFT JOIN destinations d ON l.location_id = d.location_id
        WHERE LOWER(l.city) LIKE ? OR LOWER(l.country) LIKE ? OR LOWER(d.famous_attractions) LIKE ? OR LOWER(d.description) LIKE ?
    `;

  db.all(sql, [query, query, query, query], (err, locRows) => {
    if (err) return res.status(500).json({ error: err.message });

    // Search Accommodations
    db.all(
      `SELECT hotel_name, room_type, price_per_night, amenities FROM accommodations WHERE LOWER(hotel_name) LIKE ?`,
      [query],
      (err, accRows) => {
        if (err) return res.status(500).json({ error: err.message });

        // Search Routes/Providers
        db.all(
          `
                SELECT r.transport_type, p.provider_name, src.city as source, dst.city as destination
                FROM transport_routes r
                JOIN transport_providers p ON r.provider_id = p.provider_id
                JOIN locations src ON r.source_location = src.location_id
                JOIN locations dst ON r.destination_location = dst.location_id
                WHERE LOWER(p.provider_name) LIKE ? OR LOWER(src.city) LIKE ? OR LOWER(dst.city) LIKE ? OR LOWER(r.transport_type) LIKE ?
            `,
          [query, query, query, query],
          (err, routeRows) => {
            if (err) return res.status(500).json({ error: err.message });

            res.json({
              locations: locRows,
              accommodations: accRows,
              routes: routeRows,
            });
          },
        );
      },
    );
  });
});
app.get("/api/locations", (req, res) => {
  // We join locations & destinations to form the rich object the frontend expects
  const query = `
        SELECT l.city as name, l.tourist_category as type, l.country, 
               d.famous_attractions as attractions, d.local_festivals as activities, d.best_season as seasons
        FROM locations l
        LEFT JOIN destinations d ON l.location_id = d.location_id
    `;

  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    const locationsDB = {};
    rows.forEach((r) => {
      locationsDB[r.name] = {
        type: r.type || "City",
        country: r.country,
        // Mocking transport array for now since we haven't mapped routes to string arrays yet
        transports: ["Flights", "Trains", "Bus"],
        attractions: r.attractions ? r.attractions.split(", ") : [],
        accommodations: ["Luxury Hotel", "Budget Inn"],
        activities: r.activities ? r.activities.split(", ") : [],
        seasons: r.seasons || "All year round",
      };
    });

    res.json({ locations: locationsDB });
  });
});

app.post("/api/search/logs", authenticateToken, (req, res) => {
  const { query, type } = req.body;
  db.run(
    "INSERT INTO search_logs (user_id, search_query, search_type) VALUES (?, ?, ?)",
    [req.user.id, query, type || "global"],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.sendStatus(201);
    },
  );
});

app.get("/api/explore", (req, res) => {
  const query = `
        SELECT d.destination_name, d.description, l.city, l.country, d.famous_attractions, d.local_festivals, d.best_season
        FROM destinations d
        JOIN locations l ON d.location_id = l.location_id
        LIMIT 10
    `;
  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ explore: rows });
  });
});

// Middleware to protect routes
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Frontend running on http://localhost:${PORT}/index.html`);
});
