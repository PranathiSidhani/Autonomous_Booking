const app = {
  state: {
    history: ['home'],
    bookingDetails: {},
    selectedMode: "hybrid",
    simInterval: null,
    chatState: 0,
    usersDB: [],
    // store basic user profile and histories
    userProfile: { name: "", email: "", bookings: [] },
    locationsDB: {
      Paris: {
        type: "City",
        country: "France",
        transports: ["Flights", "Trains"],
        attractions: ["Eiffel Tower", "Louvre Museum"],
        accommodations: ["Ritz Paris", "Budget Inn"],
        activities: ["Seine River Cruise", "Wine Tasting"],
        seasons: "Spring (April-June), Fall (Sept-Nov)",
      },
      Dubai: {
        type: "City",
        country: "UAE",
        transports: ["Flights", "Waterways"],
        attractions: ["Burj Khalifa", "Desert Safari"],
        accommodations: ["Burj Al Arab", "CityMax"],
        activities: ["Skydiving", "Dune Bashing"],
        seasons: "Winter (Nov-March)",
      },
      Tokyo: {
        type: "City",
        country: "Japan",
        transports: ["Flights", "Trains"],
        attractions: ["Shibuya Crossing", "Senso-ji"],
        accommodations: ["Aman Tokyo", "Capsule Hotel"],
        activities: ["Tea Ceremony", "Anime Tour"],
        seasons: "Spring (Cherry Blossoms), Fall",
      },
      "New York": {
        type: "City",
        country: "USA",
        transports: ["Flights", "Trains", "Bus"],
        attractions: ["Statue of Liberty", "Central Park"],
        accommodations: ["The Plaza", "Holiday Inn"],
        activities: ["Broadway Show", "Helicopter Tour"],
        seasons: "Fall, Spring",
      },
      Goa: {
        type: "City",
        country: "India",
        transports: ["Flights", "Trains", "Bus"],
        attractions: ["Baga Beach", "Dudhsagar Falls"],
        accommodations: ["Taj Exotica", "Beach Shack"],
        activities: ["Scuba Diving", "Sunburn Festival"],
        seasons: "Winter (Nov-Feb)",
      },
      Kerala: {
        type: "State",
        country: "India",
        transports: ["Flights", "Trains", "Waterways", "Bus"],
        attractions: ["Backwaters", "Munnar"],
        accommodations: ["Houseboat", "Kumarakom Resort"],
        activities: ["Ayurvedic Spa", "Kathakali Show"],
        seasons: "Winter (Sept-March)",
      },
      Jaipur: {
        type: "City",
        country: "India",
        transports: ["Flights", "Trains", "Bus"],
        attractions: ["Hawa Mahal", "Amer Fort"],
        accommodations: ["Rambagh Palace", "Heritage Inn"],
        activities: ["Hot Air Balloon", "Kite Festival"],
        seasons: "Winter (Oct-March)",
      },
      Manali: {
        type: "City",
        country: "India",
        transports: ["Bus", "Trains (nearest)"],
        attractions: ["Rohtang Pass", "Solang Valley"],
        accommodations: ["Snow Valley Resorts", "Homestay"],
        activities: ["Skiing", "Paragliding"],
        seasons: "Summer (May-June), Winter (Dec-Feb)",
      },
      London: {
        type: "City",
        country: "UK",
        transports: ["Flights", "Trains", "Bus"],
        attractions: ["Big Ben", "London Eye"],
        accommodations: ["The Ritz", "Holiday Inn"],
        activities: ["Thames Cruise", "West End Show"],
        seasons: "Spring (March-May)",
      },
      Rome: {
        type: "City",
        country: "Italy",
        transports: ["Flights", "Trains"],
        attractions: ["Colosseum", "Vatican City"],
        accommodations: ["Hotel Eden", "B&B Roma"],
        activities: ["Pasta Making Class", "Vespa Tour"],
        seasons: "Spring (April-June), Fall (Sept-Oct)",
      },
      Agra: {
        type: "City",
        country: "India",
        transports: ["Trains", "Bus"],
        attractions: ["Taj Mahal", "Agra Fort"],
        accommodations: ["Oberoi Amarvilas", "Taj Hotel"],
        activities: ["Heritage Walk", "Mughlai Food Tour"],
        seasons: "Winter (Oct-March)",
      },
      Mumbai: {
        type: "City",
        country: "India",
        transports: ["Flights", "Trains", "Waterways", "Bus"],
        attractions: ["Gateway of India", "Marine Drive"],
        accommodations: ["Taj Mahal Palace", "Trident"],
        activities: ["Bollywood Tour", "Street Food Walk"],
        seasons: "Winter (Nov-Feb)",
      },
    },
    transportRoutesDB: [],
    transportBookingsDB: [],
    accommodationListingsDB: [],
    accommodationBookingsDB: [],
    touristAttractionsDB: [],
    activitiesAndFestivalsDB: [],
    travelItinerariesDB: [],
    paymentsDB: [],
    receiptsDB: [],

    // hardcoded mock hotel database grouped by destination
    hotelsDB: {
      "New Delhi": [
        {
          name: "HOTEL ASHOKA CONTINENTAL",
          location: "New Delhi",
          amenity: "☕ Breakfast included",
          amenityVisible: false,
          policies: ["Fully refundable", "Reserve now, pay later"],
          rating: "5.0",
          ratingColor: "#e2e8f0; color: #0f172a",
          reviews: "23 external reviews ⓘ",
          discountText: "45% off",
          discountColor: "#059669",
          strikePrice: "₹2,499",
          currentPrice: "₹1,374",
          totalSubtext: "₹2,886 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=600"
        },
        {
          name: "UDS Villa - Next to VFS, Walking to Connaught Place",
          location: "New Delhi",
          amenity: "☕ Breakfast included",
          amenityVisible: true,
          policies: ["Fully refundable"],
          rating: "8.2",
          ratingColor: "#059669",
          ratingText: "Very good",
          reviews: "65 reviews",
          discountText: "32% off",
          discountColor: "#059669",
          strikePrice: "₹10,300",
          currentPrice: "₹6,968",
          totalSubtext: "₹16,753 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1590490359683-658d3d23f972?q=80&w=600"
        },
        {
          name: "Citadines Paras Square Gurugram",
          location: "Sohna (Near Delhi)",
          amenity: "🏊 Pool",
          amenityVisible: true,
          policies: ["Fully refundable", "Reserve now, pay later"],
          rating: "9.2",
          ratingColor: "#059669",
          ratingText: "Wonderful",
          reviews: "9 reviews",
          discountText: "We have 8 left at",
          discountColor: "#368269",
          strikePrice: "",
          currentPrice: "₹5,400",
          totalSubtext: "₹11,340 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1542314831-c6a4d14d837e?q=80&w=600"
        }
      ],
      "Paris": [
        {
          name: "Le Meurice – Dorchester Collection",
          location: "Paris City Centre",
          amenity: "🍷 Spa and Fitness Center",
          amenityVisible: true,
          policies: ["Free cancellation before May 15"],
          rating: "9.6",
          ratingColor: "#059669",
          ratingText: "Exceptional",
          reviews: "342 reviews",
          discountText: "Special Deal",
          discountColor: "#368269",
          strikePrice: "₹82,500",
          currentPrice: "₹65,800",
          totalSubtext: "₹74,500 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1517840901100-8179e982acb7?q=80&w=600"
        },
        {
          name: "Ritz Paris",
          location: "1st Arrondissement",
          amenity: "🏊 Indoor Pool • 🍸 Bar",
          amenityVisible: true,
          policies: ["Reserve now, pay later"],
          rating: "9.8",
          ratingColor: "#059669",
          ratingText: "Exceptional",
          reviews: "1.5k reviews",
          discountText: "Limited Offer",
          discountColor: "#059669",
          strikePrice: "₹1,15,000",
          currentPrice: "₹95,000",
          totalSubtext: "₹1,05,000 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=600"
        }
      ],
      "New York": [
        {
          name: "The Plaza",
          location: "Midtown Manhattan, New York",
          amenity: "🏙️ City View • 🍸 Bar/Lounge",
          amenityVisible: true,
          policies: ["Fully refundable"],
          rating: "8.8",
          ratingColor: "#e2e8f0; color: #0f172a",
          ratingText: "Excellent",
          reviews: "1.2k reviews",
          discountText: "Only 2 rooms left",
          discountColor: "#368269",
          strikePrice: "",
          currentPrice: "₹95,000",
          totalSubtext: "₹1,12,000 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600"
        },
        {
          name: "Holiday Inn Times Square",
          location: "Times Square",
          amenity: "☕ Breakfast included • 🏋️ Gym",
          amenityVisible: true,
          policies: ["Fully refundable", "Reserve now, pay later"],
          rating: "8.1",
          ratingColor: "#059669",
          ratingText: "Very good",
          reviews: "3k reviews",
          discountText: "20% off",
          discountColor: "#059669",
          strikePrice: "₹25,000",
          currentPrice: "₹20,000",
          totalSubtext: "₹23,500 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=600"
        }
      ],
      "Bali": [
        {
          name: "The Ritz-Carlton, Bali",
          location: "Nusa Dua",
          amenity: "🏖️ Beachfront resort • 🏊 Private Pool",
          amenityVisible: true,
          policies: ["Reserve now, pay later"],
          rating: "9.2",
          ratingColor: "#059669",
          ratingText: "Wonderful",
          reviews: "854 reviews",
          discountText: "15% off",
          discountColor: "#059669",
          strikePrice: "₹45,000",
          currentPrice: "₹38,250",
          totalSubtext: "₹43,200 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=600"
        }
      ],
      "Dubai": [
        {
          name: "Burj Al Arab Jumeirah",
          location: "Umm Suqeim, Dubai",
          amenity: "🏖️ Private Beach • 🍽️ 9 Signature Restaurants",
          amenityVisible: true,
          policies: ["Reserve now, pay later"],
          rating: "9.6",
          ratingColor: "#059669",
          ratingText: "Exceptional",
          reviews: "2.1k reviews",
          discountText: "Exclusive Deal",
          discountColor: "#368269",
          strikePrice: "₹1,80,000",
          currentPrice: "₹1,50,000",
          totalSubtext: "₹1,85,000 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=600"
        }
      ],
      "Tokyo": [
        {
          name: "Aman Tokyo",
          location: "Otemachi, Tokyo",
          amenity: "🍷 Spa • 🏙️ Skyline Views",
          amenityVisible: true,
          policies: ["Fully refundable"],
          rating: "9.8",
          ratingColor: "#059669",
          ratingText: "Exceptional",
          reviews: "956 reviews",
          discountText: "10% off",
          discountColor: "#059669",
          strikePrice: "₹1,10,000",
          currentPrice: "₹99,000",
          totalSubtext: "₹1,15,500 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=600"
        }
      ],
      "Goa": [
        {
          name: "Taj Exotica Resort & Spa",
          location: "Benaulim, Goa",
          amenity: "🏖️ Beachfront • 🏊 Pool",
          amenityVisible: true,
          policies: ["Fully refundable", "Reserve now, pay later"],
          rating: "9.4",
          ratingColor: "#059669",
          ratingText: "Wonderful",
          reviews: "1.8k reviews",
          discountText: "Limited Offer",
          discountColor: "#059669",
          strikePrice: "₹25,000",
          currentPrice: "₹20,500",
          totalSubtext: "₹24,190 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=600"
        }
      ],
      "Kerala": [
        {
          name: "Kumarakom Lake Resort",
          location: "Kumarakom",
          amenity: "🚤 Houseboat Access • 🌿 Ayurveda",
          amenityVisible: true,
          policies: ["Reserve now, pay later"],
          rating: "9.2",
          ratingColor: "#059669",
          ratingText: "Wonderful",
          reviews: "1.1k reviews",
          discountText: "25% off",
          discountColor: "#059669",
          strikePrice: "₹30,000",
          currentPrice: "₹22,500",
          totalSubtext: "₹26,550 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=600"
        }
      ],
      "Jaipur": [
        {
          name: "Rambagh Palace",
          location: "Rambagh, Jaipur",
          amenity: "🏰 Heritage Property • 🍽️ Fine Dining",
          amenityVisible: true,
          policies: ["Fully refundable"],
          rating: "9.8",
          ratingColor: "#059669",
          ratingText: "Exceptional",
          reviews: "2.5k reviews",
          discountText: "We have 4 left at",
          discountColor: "#368269",
          strikePrice: "",
          currentPrice: "₹65,000",
          totalSubtext: "₹76,700 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=600"
        }
      ],
      "Manali": [
        {
          name: "The Himalayan",
          location: "Hadimba Road, Manali",
          amenity: "🏔️ Mountain View • 🏰 Castle Style",
          amenityVisible: true,
          policies: ["Fully refundable", "Reserve now, pay later"],
          rating: "9.0",
          ratingColor: "#059669",
          ratingText: "Wonderful",
          reviews: "820 reviews",
          discountText: "15% off",
          discountColor: "#059669",
          strikePrice: "₹18,000",
          currentPrice: "₹15,300",
          totalSubtext: "₹18,054 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1623345805780-8f01f714e65f?q=80&w=600"
        }
      ],
      "London": [
        {
          name: "The Ritz London",
          location: "Piccadilly, London",
          amenity: "☕ Afternoon Tea • 🍽️ Michelin Star",
          amenityVisible: true,
          policies: ["Reserve now, pay later"],
          rating: "9.5",
          ratingColor: "#059669",
          ratingText: "Exceptional",
          reviews: "3.2k reviews",
          discountText: "Only 1 room left",
          discountColor: "#368269",
          strikePrice: "",
          currentPrice: "₹85,000",
          totalSubtext: "₹1,00,300 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=600"
        }
      ],
      "Rome": [
        {
          name: "Hotel Eden – Dorchester Collection",
          location: "Via Ludovisi, Rome",
          amenity: "🏙️ Panoramic Views • 🍷 Fine Dining",
          amenityVisible: true,
          policies: ["Free cancellation"],
          rating: "9.4",
          ratingColor: "#059669",
          ratingText: "Exceptional",
          reviews: "1.4k reviews",
          discountText: "Special Deal",
          discountColor: "#368269",
          strikePrice: "₹75,000",
          currentPrice: "₹65,000",
          totalSubtext: "₹76,700 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=600"
        }
      ],
      "Agra": [
        {
          name: "The Oberoi Amarvilas",
          location: "Taj East Gate, Agra",
          amenity: "🕌 Taj Mahal View • 🏊 Terraced Pool",
          amenityVisible: true,
          policies: ["Fully refundable"],
          rating: "9.9",
          ratingColor: "#059669",
          ratingText: "Exceptional",
          reviews: "4.5k reviews",
          discountText: "Exclusive",
          discountColor: "#059669",
          strikePrice: "",
          currentPrice: "₹55,000",
          totalSubtext: "₹64,900 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1585506942812-e72e4d7ef370?q=80&w=600"
        }
      ],
      "Mumbai": [
        {
          name: "The Taj Mahal Palace",
          location: "Colaba, Mumbai",
          amenity: "🌊 Sea View • 🍽️ 10 Restaurants",
          amenityVisible: true,
          policies: ["Fully refundable", "Reserve now, pay later"],
          rating: "9.7",
          ratingColor: "#059669",
          ratingText: "Exceptional",
          reviews: "8.2k reviews",
          discountText: "10% off",
          discountColor: "#059669",
          strikePrice: "₹22,000",
          currentPrice: "₹19,800",
          totalSubtext: "₹23,364 total<br>includes taxes & fees",
          imgUrl: "https://images.unsplash.com/photo-1563853110290-7f9f74377bb4?q=80&w=600"
        }
      ]
    }
  },

  pages: [
    "home",
    "transport",
    "accommodation",
    "explore",
    "mode-selection",
    "ai-dashboard",
    "manual-payment",
    "approval",
    "confirmation",
    "profile"
  ],

  init() {
    // Fetch dynamic locations instead of just using hardcoded
    fetch('/api/locations')
      .then(res => res.json())
      .then(data => {
        if (data.locations) {
          this.state.locationsDB = data.locations;
        }
      })
      .catch(err => console.error("Error loading locations from backend:", err));
      
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
        fetch('/api/auth/me', {
            headers: { 'Authorization': 'Bearer ' + token }
        }).then(res => res.json())
          .then(data => {
              if (data.user) {
                  this.state.userProfile = { name: data.user.name, email: data.user.email, bookings: [] };
                  document.getElementById("nav-login-btn").style.display = "none";
                  document.getElementById("nav-signup-btn").style.display = "none";
                  let profileLink = document.getElementById("nav-profile-link");
                  profileLink.style.display = "block";
                  profileLink.innerText = "Welcome, " + data.user.name;
                  document.getElementById("nav-logout-btn").style.display = "block";
                  this.fetchBookings();
              }
          }).catch(console.error);
    }
    
    // Fetch Explore sections
    fetch('/api/explore').then(res => res.json()).then(data => {
        if(data.explore) {
            const container = document.getElementById("explore-dynamic-grid");
            if (container) {
                container.innerHTML = data.explore.map(d => `
                    <div class="destination-card" style="
                      background-image: linear-gradient(to top, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=600');
                      padding: 2rem;
                      text-align: center;
                      display: flex;
                      flex-direction: column;
                      justify-content: center;
                    " onclick="app.showDestinationDetails('${d.city}')">
                      <h4>${d.destination_name} (${d.city}, ${d.country})</h4>
                      <p style="color: #cbd5e1; font-size: 0.9rem; margin-top: 0.5rem; margin-bottom: 0.5rem;">${d.description}</p>
                      <small style="color: var(--accent-cyan); display: block;">Attractions: ${d.famous_attractions}</small>
                      <small style="color: var(--warning); display: block; margin-top:0.25rem;">Best Season: ${d.best_season}</small>
                    </div>
                `).join('');
            }
        }
    }).catch(console.error);
  },

  fetchBookings() {
     const token = localStorage.getItem('token');
     if (!token) return;
     fetch('/api/bookings', {
         headers: { 'Authorization': 'Bearer ' + token }
     }).then(res => res.json())
       .then(data => {
           if (data.bookings) {
               this.state.userProfile.bookings = data.bookings.map(b => ({
                   details: {
                       transportType: b.transportType,
                       provider: b.provider,
                       source: b.source,
                       destination: b.destination,
                       departure: b.departure,
                       passengers: b.passengers,
                       seat: b.seat
                   },
                   status: b.status,
                   itinerary: b.itinerary
               }));
           }
       }).catch(console.error);
  },


  renderAccommodations(destination) {
    const container = document.querySelector('.hotel-list-container');
    if (!container) return;
    
    // Look up hotels for exact match or default to New Delhi if not found
    let hotels = this.state.hotelsDB[destination] || this.state.hotelsDB["New Delhi"];
    
    if (!hotels || hotels.length === 0) {
      container.innerHTML = '<div style="padding: 2rem; text-align: center; color: white;"><h3>No accommodations available for this destination.</h3></div>';
      return;
    }

    let html = '';
    hotels.forEach(hotel => {
      let policiesHtml = hotel.policies.map(p => `<div class="hotel-policy">${p}</div>`).join('');
      let amenityHtml = hotel.amenityVisible ? `<div class="hotel-amenity">${hotel.amenity}</div>` : '';
      let ratingTextHtml = hotel.ratingText ? `<div style="line-height: 1.2;"><strong>${hotel.ratingText}</strong><br><span style="font-size:0.8rem; font-weight:normal; color: #64748b;">${hotel.reviews}</span></div>` : `<span>${hotel.reviews}</span>`;
      let strikePriceHtml = hotel.strikePrice ? `<span class="strike-price">${hotel.strikePrice}</span>` : '';
      
      html += `
        <div class="hotel-card-horizontal" onclick="app.showAlert('Hotel Booking', 'Opening booking page for ${hotel.name}...')">
          <div class="hotel-card-img-wrapper">
            <img src="${hotel.imgUrl}" alt="${hotel.name}" class="hotel-card-img">
            <button class="fav-btn" onclick="event.stopPropagation();">♥</button>
            <button class="carousel-arrow left" onclick="event.stopPropagation();">‹</button>
            <button class="carousel-arrow right" onclick="event.stopPropagation();">›</button>
          </div>
          <div class="hotel-card-content">
            <div class="hotel-card-info">
              <h3>${hotel.name}</h3>
              <div class="hotel-location">${hotel.location}</div>
              ${amenityHtml}
              <div style="margin-top: auto;">
                ${policiesHtml}
                <div class="hotel-rating-container" style="margin-top: 0.5rem; ${hotel.ratingText ? 'align-items: flex-start;' : ''}">
                  <span class="rating-badge" style="background: ${hotel.ratingColor};">${hotel.rating}</span>
                  ${ratingTextHtml}
                </div>
              </div>
            </div>
            <div class="hotel-card-pricing">
              <span class="discount-badge" style="background: ${hotel.discountColor};">${hotel.discountText}</span>
              <div class="price-container">
                ${strikePriceHtml}
                <span class="current-price">${hotel.currentPrice}</span>
              </div>
              <div class="price-subtext">${hotel.totalSubtext}</div>
            </div>
          </div>
        </div>
      `;
    });
    
    container.innerHTML = html;
  },

  // custom alert logic
  _alertCallback: null,

  showAlert(title, message, callback) {
    document.getElementById("custom-alert-title").innerText = title;
    document.getElementById("custom-alert-msg").innerText = message;
    document.getElementById("custom-alert-overlay").classList.add("active");
    this._alertCallback = callback;
  },

  closeAlert() {
    document.getElementById("custom-alert-overlay").classList.remove("active");
    if (this._alertCallback) this._alertCallback();
    this._alertCallback = null;
  },

  // navigation and history
  navigateTo(pageId) {
    // hide all pages
    this.pages.forEach((p) => {
      const el = document.getElementById(p + "-section");
      if (el) el.classList.remove("active");
    });
    
    // push to history if different
    if (this.state.history.length === 0 || this.state.history[this.state.history.length - 1] !== pageId) {
      if(pageId === 'home') {
         this.state.history = ['home']; // reset
      } else {
         this.state.history.push(pageId);
      }
    }
    
    // update back button visibility
    const backContainer = document.getElementById("global-back-container");
    if(backContainer) {
       backContainer.style.display = (this.state.history.length > 1 && pageId !== 'home') ? "block" : "none";
    }

    const target = document.getElementById(pageId + "-section");
    if (target) {
      target.classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
      
      if (pageId === "profile") {
        this.showProfile();
      }
      if (pageId === "transport") {
        // Prepare transport booking form display
        const tType = this.state.bookingDetails.transportType || "Flight";
        const dType = document.getElementById("display-transport");
        if(dType) dType.innerText = tType;
        this.updateSeatOptions();
      }
      if (pageId === "accommodation") {
        // Render dynamic accommodations based on destination
        this.renderAccommodations(this.state.bookingDetails.destination || "New Delhi");
      }
    }
  },

  goBack() {
    if (this.state.history.length > 1) {
      this.state.history.pop(); // pop current
      const prev = this.state.history[this.state.history.length - 1];
      this.state.history.pop(); // pop prev because navigateTo pushes it again
      this.navigateTo(prev);
    }
  },

  selectTransport(type) {
    this.state.bookingDetails.transportType = type;
    this.navigateTo("mode-selection");
  },

  selectMode(mode) {
    this.state.selectedMode = mode;
    this.navigateTo("transport");
  },

  updateSeatOptions() {
    const ageInput = document.querySelector('input[name="pAge"]');
    const seatSelect = document.getElementById('seat-preference');
    if(!ageInput || !seatSelect) return;
    
    const age = parseInt(ageInput.value) || 0;
    const tType = this.state.bookingDetails.transportType || "Flight";
    
    if (tType === "Flight") {
        seatSelect.innerHTML = '<option>No Preference</option><option>Window</option><option>Aisle</option>';
    } else if (tType === "Waterway") {
        seatSelect.innerHTML = '<option>Inside Cabin</option><option>Ocean View</option><option>Balcony</option><option>Suite</option>';
    } else if (tType === "Train") {
        if (age > 40) {
            seatSelect.innerHTML = '<option>Lower</option><option>Middle</option>';
        } else {
            seatSelect.innerHTML = '<option>Lower</option><option>Middle</option><option>Upper</option>';
        }
    } else if (tType === "Bus") {
        if (age > 40) {
            seatSelect.innerHTML = '<option>Lower</option>';
        } else {
            seatSelect.innerHTML = '<option>Lower</option><option>Upper</option>';
        }
    }
  },

  handleGlobalSearch(e) {
    e.preventDefault();
    const query = document.getElementById("search-input").value.trim();
    if (!query) return;

    fetch('/api/search?q=' + encodeURIComponent(query))
      .then(res => res.json())
      .then(data => {
        let resultsHTML = "";

        if (data.locations && data.locations.length > 0) {
            resultsHTML += "<h4>Locations & Destinations</h4>";
            data.locations.forEach(loc => {
                resultsHTML +=
                  '<div style="border-bottom:1px solid #334155; padding:1rem 0;">' +
                  "<h4>" + loc.name +
                  ' <span style="font-size:0.8rem; background:var(--primary-color); padding:0.2rem 0.5rem; border-radius:4px; margin-left:0.5rem;">' +
                  (loc.type || 'City') + "</span></h4>" +
                  '<p style="font-size:0.9rem; color:var(--text-secondary); margin-top:0.5rem;">' +
                  (loc.country ? "Country: " + loc.country : "") +
                  (loc.description ? "<br>Info: " + loc.description : "") +
                  (loc.attractions ? "<br>Attractions: " + loc.attractions : "") +
                  (loc.activities ? "<br>Activities: " + loc.activities : "") +
                  (loc.seasons ? "<br>Best Seasons: " + loc.seasons : "") +
                  "</p>" +
                  "</div>";
            });
        }

        if (data.accommodations && data.accommodations.length > 0) {
            resultsHTML += "<h4 style='margin-top:1rem;'>Hotels & Accommodations</h4>";
            data.accommodations.forEach(acc => {
                resultsHTML += '<div style="border-bottom:1px solid #334155; padding:0.5rem 0;">' + acc.hotel_name + ' (' + acc.room_type + ') - $' + acc.price_per_night + '/night<br><span style="font-size:0.8rem; color:gray;">' + acc.amenities + '</span></div>';
            });
        }

        if (data.routes && data.routes.length > 0) {
            resultsHTML += "<h4 style='margin-top:1rem;'>Transport Routes</h4>";
            data.routes.forEach(r => {
                resultsHTML += '<div style="border-bottom:1px solid #334155; padding:0.5rem 0;">' + r.source + ' to ' + r.destination + '<br><span style="font-size:0.8rem; color:gray;">' + r.transport_type + ' via ' + r.provider_name + '</span></div>';
            });
        }

        if (!resultsHTML) {
            resultsHTML = "<p>No matches found in the database.</p>";
        }

        document.getElementById("search-results-content").innerHTML = "<h3>Search Results</h3>" + resultsHTML;
        document.getElementById("search-results-modal").classList.add("active");
        
        // Log search asynchronously
        const token = localStorage.getItem('token');
        if (token) fetch('/api/search/logs', { method: 'POST', headers: { 'Content-Type':'application/json', 'Authorization': 'Bearer ' + token }, body: JSON.stringify({query: query, type: 'global'})});
      })
      .catch(err => console.error("Search API Error:", err));
  },

  closeSearchModal(e) {
    if (e && e.target.id !== "search-results-modal") return;
    document.getElementById("search-results-modal").classList.remove("active");
  },

  handleTransportBookingSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const data = Object.fromEntries(fd.entries());
    // keep pre-existing specific properties like transportType
    this.state.bookingDetails = { ...this.state.bookingDetails, ...data };

    const tType = this.state.bookingDetails.transportType || "Flight";
    let seatNum = "";
    if (tType === "Flight") {
      seatNum = (Math.floor(Math.random() * 30) + 1) + ["A", "B", "C", "D", "E", "F"][Math.floor(Math.random() * 6)];
    } else if (tType === "Train") {
      seatNum = ["S1", "S2", "B1", "B2", "A1"][Math.floor(Math.random() * 5)] + "-" + (Math.floor(Math.random() * 72) + 1);
    } else if (tType === "Bus") {
      seatNum = "Seat " + (Math.floor(Math.random() * 40) + 1);
    } else if (tType === "Waterway") {
      seatNum = "Cabin " + (Math.floor(Math.random() * 500) + 100);
    }
    
    const pref = this.state.bookingDetails.seat;
    if (pref && pref !== "No Preference" && !pref.includes("(")) {
      this.state.bookingDetails.seat = pref + " (" + seatNum + ")";
    } else if ((!pref || pref === "No Preference") && (!this.state.bookingDetails.seat || !this.state.bookingDetails.seat.includes(seatNum))) {
      this.state.bookingDetails.seat = seatNum;
    }

    if (this.state.selectedMode === "manual") {
      this.navigateTo("manual-payment");
    } else {
      this.navigateTo("ai-dashboard");
      this.startAIProcess();
    }
  },

  startAIProcess() {
    const timelineEl = document.getElementById("ai-timeline");
    const steps = [
      "Understand user request and constraints",
      "Search available transport options globally",
      "Compare routes, agencies, and prices",
      "Select best travel option matching budget and schedule",
      "Fill external agency booking form automatically",
      "Navigate to external payment gateway and halt",
    ];

    timelineEl.innerHTML = steps
      .map(function (s, i) {
        return (
          '<li class="timeline-step" id="step-' +
          (i + 1) +
          '">' +
          '<div class="step-title">Step ' +
          (i + 1) +
          "</div>" +
          '<div class="step-desc">' +
          s +
          "</div>" +
          "</li>"
        );
      })
      .join("");

    let current = 1;

    const processMap = () => {
      if (current > steps.length) {
        clearInterval(this.state.simInterval);
        setTimeout(() => {
          this.prepareApprovalPage();
          // Alert user that approval is needed
          this.showAlert("Approval Required", "AI has prepared your booking. Please review and approve.");
          this.navigateTo("approval");
        }, 1000);
        return;
      }

      if (current > 1) {
        const prev = document.getElementById("step-" + (current - 1));
        prev.classList.remove("active");
        prev.classList.add("completed");
      }
      const curr = document.getElementById("step-" + current);
      curr.classList.add("active");

      current++;
    };

    if(this.state.simInterval) clearInterval(this.state.simInterval);
    processMap();
    this.state.simInterval = setInterval(processMap, 1500);
  },

  prepareApprovalPage() {
    const details = this.state.bookingDetails;
    const tType = details.transportType || "Flight";
    
    // Auto-generate some provider name based on Transport
    let provider = "";
    if(tType === "Flight") provider = "Air India AI-203";
    else if(tType === "Train") provider = "Rajdhani Express 12951";
    else if(tType === "Bus") provider = "Orange Travels Bus-102";
    else provider = "Royal Caribbean Cruise";
    
    this.state.bookingDetails.provider = provider;

    const html =
      '<div class="summary-row"><span class="summary-label">Transport Type</span><span class="summary-val">' + tType + ' (' + provider + ')</span></div>' +
      '<div class="summary-row"><span class="summary-label">Route</span><span class="summary-val">' +
      details.source +
      " to " +
      details.destination +
      "</span></div>" +
      '<div class="summary-row"><span class="summary-label">Departure</span><span class="summary-val">' +
      details.departure +
      " 08:00 AM</span></div>" +
      '<div class="summary-row"><span class="summary-label">Passenger Details</span><span class="summary-val">' +
      details.pName +
      " (" +
      details.passengers +
      " pax) - " + details.seat + " seat</span></div>" +
      '<div class="summary-divider mt-6 mb-4"></div>' +
      '<div class="summary-row"><span class="summary-label">Base Fare</span><span class="summary-val">$450.00</span></div>' +
      '<div class="summary-row"><span class="summary-label">Taxes & Fees</span><span class="summary-val">$32.50</span></div>' +
      '<div class="summary-row"><span class="summary-label" style="font-weight:bold; color:white;">Total Price</span><span class="summary-val" style="font-weight:bold; color:var(--primary-color); font-size:1.2rem;">$482.50</span></div>';
    document.getElementById("booking-summary-details").innerHTML = html;
  },

  processDecision(decision, e) {
    if (e) e.preventDefault();
    this.navigateTo("confirmation");

    const details = this.state.bookingDetails;
    const receipt = document.getElementById("receipt-area");
    
    if (decision === "approve") {
      this.showAlert("Payment Confirmed", "Your booking payment was successful!");
      
      // push to user profile history
      if (this.state.userProfile) {
        let record = {
          details: { ...details },
          status: "Confirmed",
          itinerary: "", // to be updated
        };
        this.state.userProfile.bookings.push(record);
        var lastBookingIndex = this.state.userProfile.bookings.length - 1;
      }
      
      const provider = details.provider || "AI Provider";
      const tType = details.transportType || "Flight";

      receipt.innerHTML =
        '<div style="text-align:center; margin-bottom:2rem;">' +
        '<div style="font-size:4rem; color:var(--success);">✅</div>' +
        '<h2 style="color:var(--success);">Booking Confirmed</h2>' +
        "<p>Digital Receipt generated. An email has been sent.</p>" +
        "</div>" +
        '<div class="receipt" style="background:#1e293b; padding:2rem; border-radius:12px; border:1px dashed #3B82F6;">' +
        "<h4>Official Receipt</h4>" +
        '<p><strong>Booking ID:</strong> <span class="mono">AB-' +
        Math.floor(Math.random() * 100000) +
        "</span></p>" +
        "<p><strong>Date of Booking:</strong> " +
        new Date().toLocaleDateString() +
        "</p>" +
        '<hr style="margin:1rem 0; border:none; border-top:1px dashed #334155;">' +
        "<p><strong>Passenger(s):</strong> " +
        (details.pName || "User") +
        " (" +
        (details.passengers || 1) +
        " Person)</p>" +
        "<p><strong>Contact Details:</strong> " +
        (details.email || "N/A") +
        ", " +
        (details.phone || "N/A") +
        "</p>" +
        "<p><strong>Transport Info:</strong> " + tType + " - " + provider + "</p>" +
        "<p><strong>Route:</strong> " +
        (details.source || "Origin") +
        " to " +
        (details.destination || "Destination") +
        "</p>" +
        "<p><strong>Departure Date & Time:</strong> " +
        (details.departure || "TBD") +
        " 08:00 AM</p>" +
        "<p><strong>Arrival Date & Time:</strong> " +
        (details.departure || "TBD") +
        " 11:30 AM</p>" +
        "<p><strong>Travel Class:</strong> " +
        (details.travelClass || "Standard") +
        "</p>" +
        "<p><strong>Seat Assigned:</strong> " +
        (details.seat || "Unassigned") +
        "</p>" +
        '<hr style="margin:1rem 0; border:none; border-top:1px dashed #334155;">' +
        "<p><strong>Payment Method:</strong> Approved Online</p>" +
        "<p><strong>Total Paid:</strong> <span style='color:var(--primary-color); font-weight:bold;'>$482.50</span></p>" +
        '<p style="margin-top:1rem; font-size:0.8rem; color:gray;">Cancellation Policy: Fully refundable up to 48 hours before departure.</p>' +
        "</div>" +
        "<!-- Dynamic Map -->" +
        '<div style="margin-top:1.5rem; text-align:center;">' +
        '<iframe width="100%" height="300" style="border:0; border-radius:12px;" loading="lazy" allowfullscreen src="https://maps.google.com/maps?q=' +
        encodeURIComponent(details.destination || "") +
        '&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe>' +
        '<p style="font-size:0.85rem; color:var(--text-secondary); margin-top:0.5rem;">Dynamic map view of ' +
        (details.destination || "destination") +
        "</p>" +
        "</div>";

      // Mock Itinerary
      var itineraryHtml =
        "<p><strong>Day 1:</strong> Arrival at " +
        details.destination +
        ", local transport check-in.</p>" +
        "<p><strong>Day 2:</strong> AI Guided sightseeing tour of famous landmarks.</p>" +
        "<p><strong>Day 3:</strong> Free exploration and cultural food trails.</p>" +
        '<div style="margin-top:1.5rem; border-top:1px solid var(--border-color); padding-top:1rem;">' +
        "<h4>Custom Itinerary Planner</h4>" +
        '<p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:0.5rem;">Add your own plans to the AI generated schedule.</p>' +
        '<div style="display:flex; gap:0.5rem;">' +
        '<input type="text" id="custom-itinerary-input" placeholder="e.g. Visit Museum at 2 PM" style="flex:1; padding:0.5rem 1rem; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-base); color:#fff; outline:none;">' +
        '<button class="btn btn-primary" onclick="app.addCustomItinerary()" style="padding:0.5rem 1.5rem;">Add</button>' +
        "</div>" +
        '<ul id="custom-itinerary-list" style="margin-top:1rem; list-style:inside; padding-left:0;"></ul>' +
        "</div>";
      document.getElementById("itinerary-content").innerHTML = itineraryHtml;
      
      if (
        typeof lastBookingIndex === "number" &&
        this.state.userProfile &&
        this.state.userProfile.bookings[lastBookingIndex]
      ) {
        this.state.userProfile.bookings[lastBookingIndex].itinerary = itineraryHtml;
      }
      
      const token = localStorage.getItem('token');
      if (token) {
          fetch('/api/bookings', {
              method: 'POST',
              headers: { 
                 'Content-Type': 'application/json',
                 'Authorization': 'Bearer ' + token
              },
              body: JSON.stringify({
                  transportType: tType,
                  provider: provider,
                  source: details.source,
                  destination: details.destination,
                  departure: details.departure,
                  passengers: details.passengers,
                  seat: details.seat,
                  pName: details.pName,
                  pAge: details.pAge,
                  pGender: details.pGender,
                  totalPrice: 482.50,
                  itinerary: itineraryHtml
              })
          }).then(res => res.json()).then(data => {
              console.log("Saved to database:", data);
              this.fetchBookings(); // refresh history
          }).catch(console.error);
      }
    } else {
      // push to user profile history as rejected
      if (this.state.userProfile) {
        let record = {
          details: { ...details },
          status: "Rejected",
          itinerary: "",
        };
        this.state.userProfile.bookings.push(record);
      }
      this.showAlert("Booking Rejected", "You aborted the booking safely.");
      receipt.innerHTML =
        '<div style="text-align:center;">' +
        '<div style="font-size:4rem; color:var(--danger);">❌</div>' +
        '<h2 style="color:var(--danger);">Booking Rejected</h2>' +
        "<p>The reservation was safely aborted by human oversight. No payments were made.</p>" +
        "</div>";
      document.getElementById("itinerary-content").innerHTML =
        "<p>No itinerary generated since booking was cancelled.</p>";
    }
  },

  addCustomItinerary() {
    const input = document.getElementById("custom-itinerary-input");
    const val = input.value.trim();
    if (!val) return;
    const li = document.createElement("li");
    li.style.marginBottom = "0.5rem";
    li.innerHTML =
      val +
      ' <span style="color:var(--danger); cursor:pointer; margin-left:1rem; font-size:0.8rem;" onclick="this.parentElement.remove()">[Remove]</span>';
    document.getElementById("custom-itinerary-list").appendChild(li);
    input.value = "";
  },

  showLocationInfo(type) {
    const dest = this.state.bookingDetails.destination;
    if (!dest) {
      this.showAlert("Notice", "No destination booked yet!");
      return;
    }

    const locKey = Object.keys(this.state.locationsDB).find(
      (k) => k.toLowerCase() === dest.toLowerCase(),
    );
    const data = locKey ? this.state.locationsDB[locKey] : null;

    if (!data) {
      this.showAlert("Notice", "No detailed info found for " + dest + " in our database yet.");
      return;
    }

    if (type === "accommodation") {
      const accs = data.accommodations
        ? data.accommodations.join(", ")
        : "No specific accommodations listed.";
        
      this.showAlert("Accommodations in " + dest, accs + "\n\nWould you like to book?", () => {
          this.navigateTo("accommodation");
      });
    } else if (type === "transports") {
      const trans = data.transports
        ? data.transports.join(", ")
        : "No specific local transport listed.";
      this.showAlert("Local Transport in " + dest, trans + "\n\nOur AI agent will handle these bookings seamlessly.");
    }
  },

  openAuthModal(type) {
    document.getElementById("auth-modal").classList.add("active");
    document.getElementById("auth-title").innerText =
      type === "login" ? "Login" : "Sign Up";
    document.getElementById("name-group").style.display =
      type === "login" ? "none" : "flex";
      
    // Clear old values
    document.getElementById("auth-email").value = "";
  },

  closeAuthModal(e) {
    if (e && e.target.id !== "auth-modal") return;
    document.getElementById("auth-modal").classList.remove("active");
  },

  handleAccommodationSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const data = Object.fromEntries(fd.entries());
    
    const token = localStorage.getItem('token');
    if (!token) {
        this.showAlert('Authentication Required', 'Please log in to book accommodations.', () => this.openAuthModal('login'));
        return;
    }
    
    fetch('/api/accommodations', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify(data)
    }).then(res => res.json()).then(resData => {
        if(resData.error) {
            this.showAlert('Error', resData.error);
        } else {
            this.showAlert('Success', 'Accommodation booked successfully!', () => this.navigateTo('home'));
        }
    }).catch(err => {
        console.error(err);
        this.showAlert('Error', 'Could not save accommodation booking.');
    });
  },

  handleAuthSubmit(e) {
    e.preventDefault();
    let emailInput = document.getElementById("auth-email");
    let email = emailInput ? emailInput.value.trim() : "";

    // 1. Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)) {
       this.showAlert("Invalid Email Format", "Email must follow proper format (e.g. user@domain.com) and contain both '@' and '.'");
       return;
    }

    let passwordInput = e.target.querySelector('input[type="password"]');
    let password = passwordInput ? passwordInput.value : "";
    let isSignup = document.getElementById("name-group").style.display !== "none";

    if (isSignup) {
        let fNameInput = document.getElementById("auth-fname");
        let lNameInput = document.getElementById("auth-lname");
        let name = (fNameInput ? fNameInput.value.trim() : "") + " " + (lNameInput ? lNameInput.value.trim() : "");
        
        fetch('/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        }).then(res => res.json()).then(data => {
            if (data.error) {
                this.showAlert("Signup Error", data.error);
            } else {
                this.showAlert("Verification Required", data.message);
                this.closeAuthModal();
            }
        }).catch(err => {
            console.error(err);
            this.showAlert("Error", "Could not connect to server. Ensure Node.js server is running.");
        });
    } else {
        fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        }).then(res => res.json()).then(data => {
            if (data.error) {
                this.showAlert("Login Error", data.error);
            } else {
                localStorage.setItem('token', data.token);
                this.showAlert("Success", "Authentication successful. Welcome aboard!");
                this.closeAuthModal();
                this.init(); // reload user data
            }
        }).catch(err => {
            console.error(err);
            this.showAlert("Error", "Could not connect to server. Ensure Node.js server is running.");
        });
    }

// Auth logic handled by the fetch wrapper in handleAuthSubmit
  },

  handleLogout() {
    localStorage.removeItem('token');
    this.showAlert("Logged Out", "Logged out successfully.");
    document.getElementById("nav-login-btn").style.display = "block";
    document.getElementById("nav-signup-btn").style.display = "block";
    document.getElementById("nav-profile-link").style.display = "none";
    document.getElementById("nav-logout-btn").style.display = "none";
    this.state.userProfile = { name: "", email: "", bookings: [] };
  },

  showDestinationDetails(dest) {
    const data = this.state.locationsDB[dest];
    if (!data) {
      this.showAlert("Location Database", "Destination: " + dest + ". Full details pending database build...");
      return;
    }

    document.getElementById("search-input").value = dest;
    this.handleGlobalSearch(new Event("submit"));
  },

  showProfile() {
    const user = this.state.userProfile;
    if (!user || (!user.name && !user.email)) return;
    
    const infoEl = document.getElementById("profile-user-info");
    infoEl.innerHTML =
      "<p><strong>Name:</strong> " +
      (user.name || "N/A") +
      "</p>" +
      "<p><strong>Email:</strong> " +
      (user.email || "N/A") +
      "</p>";

    const histEl = document.getElementById("profile-booking-history");
    if (user.bookings && user.bookings.length) {
      histEl.innerHTML =
        "<h3>Booking History</h3>" +
        user.bookings
          .map(function (b, i) {
            return (
              '<div class="booking-entry" style="margin-bottom:1rem; padding: 1rem; border: 1px solid var(--border-color); border-radius: 8px;">' +
              "<strong>Booking " +
              (i + 1) +
              ":</strong> <span style='color:" + (b.status==='Confirmed' ? 'var(--success)' : 'var(--danger)') + "'>" + b.status + "</span><br>" +
              (b.details.source || "Origin") +
              " → " +
              (b.details.destination || "Destination") +
              " on " +
              (b.details.departure || "TBA") +
              " via " + (b.details.transportType || "Flight") +
              "</div>"
            );
          })
          .join("");
    } else {
      histEl.innerHTML = "<h3>Booking History</h3><p>No transport bookings history available yet.</p>";
    }

    const itinEl = document.getElementById("profile-itinerary");
    const last = user.bookings && user.bookings[Math.max(0, user.bookings.length - 1)];
    if (last && last.itinerary && last.status === "Confirmed") {
      itinEl.innerHTML = "<h3>Latest Itinerary</h3>" + last.itinerary;
    } else {
      itinEl.innerHTML =
        "<h3>Latest Itinerary</h3><p>No active confirmed itinerary available.</p>";
    }
  },

  toggleChat() {
    const cw = document.getElementById("chat-window");
    cw.style.display = cw.style.display === "none" ? "flex" : "none";
    if (cw.style.display === "flex" && this.state.chatState === 0) {
      this.addChatMsg(
        "bot",
        "Hello! I am the Smart Travel AI Assistant. Ask me to book a trip or suggest destinations!"
      );
      this.state.chatState = 1;
    }
  },

  addChatMsg(sender, text) {
    const msgDiv = document.createElement("div");
    msgDiv.className = "chat-msg " + (sender === "bot" ? "msg-bot" : "msg-user");
    msgDiv.innerHTML = "<strong>" + (sender === "bot" ? "AI" : "You") + ":</strong> " + text;

    const container = document.getElementById("chat-messages");
    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
  },

  processChatCommand(text) {
    const token = localStorage.getItem('token');
    fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': token ? `Bearer ${token}` : '' },
        body: JSON.stringify({ message: text })
    }).then(res => res.json()).then(data => {
        if(data.reply) {
            setTimeout(() => {
                this.addChatMsg("bot", data.reply);
                
                if (data.action === 'book_transport' && data.params) {
                    this.state.bookingDetails.destination = data.params.destination;
                    this.state.bookingDetails.transportType = data.params.transportType;
                    setTimeout(() => {
                       this.navigateTo("transport");
                    }, 1500);
                }
            }, 800);
        }
    }).catch(err => {
        console.error(err);
        setTimeout(() => this.addChatMsg("bot", "I'm having trouble connecting to my brain! Please make sure the backend is running."), 800);
    });
    
    return true; // async processing
  },

  handleChatSubmit(e) {
    e.preventDefault();
    const input = document.getElementById("chat-input");
    const text = input.value.trim();
    if (!text) return;

    this.addChatMsg("user", text);
    input.value = "";

    this.processChatCommand(text);
  },

  updateProfile(e) {
      e.preventDefault();
      const name = document.getElementById("prof-name").value;
      const phone = document.getElementById("prof-phone").value;
      const token = localStorage.getItem('token');
      if (!token) return;

      fetch('/api/auth/profile', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
          body: JSON.stringify({ name, phone_number: phone })
      }).then(res => res.json()).then(data => {
          if(data.error) this.showAlert("Error", data.error);
          else {
              this.showAlert("Success", "Profile updated successfully!");
              this.init();
          }
      });
  },

  changePassword(e) {
      e.preventDefault();
      const currentPassword = document.getElementById("prof-curr-pass").value;
      const newPassword = document.getElementById("prof-new-pass").value;
      const token = localStorage.getItem('token');
      if (!token) return;

      fetch('/api/auth/password', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
          body: JSON.stringify({ currentPassword, newPassword })
      }).then(res => res.json()).then(data => {
          if(data.error) this.showAlert("Error", data.error);
          else {
              this.showAlert("Success", "Password updated successfully!");
              document.getElementById("prof-curr-pass").value = "";
              document.getElementById("prof-new-pass").value = "";
          }
      });
  }
};

window.app = app;
setTimeout(() => app.init(), 100);
