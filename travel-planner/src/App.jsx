import React, { useState } from "react";
import "./App.css";
const destinations = [
  // INDIA
  { id: 1, name: "Manali", country: "India", price: 12000, emoji: "🏔️", description: "Beautiful Himalayan mountains", rating: "4.8" },
  { id: 2, name: "Goa", country: "India", price: 15000, emoji: "🏖️", description: "Beaches and exciting nightlife", rating: "4.7" },
  { id: 3, name: "Munnar", country: "India", price: 10000, emoji: "🍃", description: "Green tea gardens and hills", rating: "4.8" },
  { id: 4, name: "Ooty", country: "India", price: 9000, emoji: "🌄", description: "Peaceful hill station", rating: "4.6" },
  { id: 5, name: "Jaipur", country: "India", price: 11000, emoji: "🏰", description: "Royal palaces and forts", rating: "4.7" },
  { id: 6, name: "Kerala", country: "India", price: 18000, emoji: "🚣", description: "Backwaters and green landscapes", rating: "4.9" },
  { id: 7, name: "Ladakh", country: "India", price: 22000, emoji: "🏔️", description: "Mountain adventures and lakes", rating: "4.9" },
  { id: 8, name: "Mysore", country: "India", price: 7000, emoji: "🏯", description: "Palaces and cultural heritage", rating: "4.6" },
  { id: 9, name: "Darjeeling", country: "India", price: 14000, emoji: "🚂", description: "Tea gardens and mountain views", rating: "4.7" },
  { id: 10, name: "Andaman", country: "India", price: 25000, emoji: "🏝️", description: "Beautiful tropical islands", rating: "4.9" },

  // ASIA
  { id: 11, name: "Bali", country: "Indonesia", price: 25000, emoji: "🏝️", description: "Tropical beaches and temples", rating: "4.9" },
  { id: 12, name: "Tokyo", country: "Japan", price: 65000, emoji: "🏯", description: "Modern city and Japanese culture", rating: "4.9" },
  { id: 13, name: "Bangkok", country: "Thailand", price: 30000, emoji: "🌆", description: "Temples and city attractions", rating: "4.7" },
  { id: 14, name: "Singapore", country: "Singapore", price: 40000, emoji: "🌃", description: "Gardens and modern architecture", rating: "4.8" },
  { id: 15, name: "Maldives", country: "Maldives", price: 45000, emoji: "🌊", description: "Crystal clear beaches", rating: "4.9" },
  { id: 16, name: "Phuket", country: "Thailand", price: 32000, emoji: "🏖️", description: "Island beaches and scenery", rating: "4.8" },
  { id: 17, name: "Seoul", country: "South Korea", price: 55000, emoji: "🏙️", description: "Technology and Korean culture", rating: "4.8" },
  { id: 18, name: "Dubai", country: "UAE", price: 35000, emoji: "🌆", description: "Luxury buildings and attractions", rating: "4.8" },
  { id: 19, name: "Hong Kong", country: "China", price: 48000, emoji: "🌉", description: "Skyline and city experiences", rating: "4.7" },
  { id: 20, name: "Kathmandu", country: "Nepal", price: 18000, emoji: "🛕", description: "Himalayan culture and temples", rating: "4.7" },

  // EUROPE
  { id: 21, name: "Paris", country: "France", price: 55000, emoji: "🗼", description: "Romantic city and architecture", rating: "4.9" },
  { id: 22, name: "London", country: "United Kingdom", price: 70000, emoji: "🎡", description: "Historic landmarks and museums", rating: "4.8" },
  { id: 23, name: "Rome", country: "Italy", price: 60000, emoji: "🏛️", description: "Ancient history and architecture", rating: "4.8" },
  { id: 24, name: "Venice", country: "Italy", price: 62000, emoji: "🚣", description: "Canals and beautiful bridges", rating: "4.9" },
  { id: 25, name: "Barcelona", country: "Spain", price: 58000, emoji: "⛪", description: "Art and Mediterranean beaches", rating: "4.8" },
  { id: 26, name: "Amsterdam", country: "Netherlands", price: 65000, emoji: "🚲", description: "Canals and colourful streets", rating: "4.7" },
  { id: 27, name: "Switzerland", country: "Switzerland", price: 85000, emoji: "🏔️", description: "Snowy mountains and lakes", rating: "4.9" },
  { id: 28, name: "Santorini", country: "Greece", price: 75000, emoji: "🏘️", description: "White houses and blue sea", rating: "4.9" },
  { id: 29, name: "Prague", country: "Czech Republic", price: 50000, emoji: "🏰", description: "Fairytale castles and bridges", rating: "4.7" },
  { id: 30, name: "Vienna", country: "Austria", price: 62000, emoji: "🎻", description: "Music and royal architecture", rating: "4.8" },

  // AMERICA
  { id: 31, name: "New York", country: "USA", price: 90000, emoji: "🗽", description: "Famous skyline and attractions", rating: "4.8" },
  { id: 32, name: "Los Angeles", country: "USA", price: 95000, emoji: "🌴", description: "Hollywood and sunny beaches", rating: "4.7" },
  { id: 33, name: "Las Vegas", country: "USA", price: 85000, emoji: "🎰", description: "Entertainment and city lights", rating: "4.7" },
  { id: 34, name: "San Francisco", country: "USA", price: 92000, emoji: "🌉", description: "Golden Gate Bridge and views", rating: "4.8" },
  { id: 35, name: "Miami", country: "USA", price: 88000, emoji: "🏖️", description: "Beautiful beaches and sunshine", rating: "4.7" },
  { id: 36, name: "Toronto", country: "Canada", price: 80000, emoji: "🏙️", description: "Modern city and CN Tower", rating: "4.8" },
  { id: 37, name: "Vancouver", country: "Canada", price: 82000, emoji: "🌲", description: "Mountains and coastal scenery", rating: "4.9" },
  { id: 38, name: "Rio de Janeiro", country: "Brazil", price: 78000, emoji: "🏖️", description: "Beaches and mountain views", rating: "4.8" },
  { id: 39, name: "Cancun", country: "Mexico", price: 72000, emoji: "🌊", description: "Tropical beaches and resorts", rating: "4.8" },
  { id: 40, name: "Cape Town", country: "South Africa", price: 68000, emoji: "⛰️", description: "Table Mountain and coastline", rating: "4.9" },

  // AUSTRALIA AND OCEANIA
  { id: 41, name: "Sydney", country: "Australia", price: 85000, emoji: "🌉", description: "Opera House and beaches", rating: "4.9" },
  { id: 42, name: "Melbourne", country: "Australia", price: 82000, emoji: "🚋", description: "Art, coffee and culture", rating: "4.8" },
  { id: 43, name: "Gold Coast", country: "Australia", price: 80000, emoji: "🏄", description: "Surfing and golden beaches", rating: "4.8" },
  { id: 44, name: "Auckland", country: "New Zealand", price: 90000, emoji: "⛵", description: "Harbours and natural scenery", rating: "4.8" },
  { id: 45, name: "Queenstown", country: "New Zealand", price: 95000, emoji: "🏔️", description: "Lakes and mountain adventures", rating: "4.9" },

  // MIDDLE EAST
  { id: 46, name: "Abu Dhabi", country: "UAE", price: 38000, emoji: "🕌", description: "Grand architecture and culture", rating: "4.8" },
  { id: 47, name: "Doha", country: "Qatar", price: 42000, emoji: "🏙️", description: "Modern skyline and museums", rating: "4.7" },
  { id: 48, name: "Istanbul", country: "Turkey", price: 50000, emoji: "🕌", description: "Historic mosques and bazaars", rating: "4.9" },
  { id: 49, name: "Petra", country: "Jordan", price: 58000, emoji: "🏜️", description: "Ancient city carved in stone", rating: "4.9" },
  { id: 50, name: "Muscat", country: "Oman", price: 40000, emoji: "🏞️", description: "Desert mountains and coastline", rating: "4.7" },

  // MORE DESTINATIONS
  { id: 51, name: "Cairo", country: "Egypt", price: 55000, emoji: "🏜️", description: "Pyramids and ancient history", rating: "4.8" },
  { id: 52, name: "Marrakech", country: "Morocco", price: 62000, emoji: "🕌", description: "Markets and colourful architecture", rating: "4.8" },
  { id: 53, name: "Reykjavik", country: "Iceland", price: 95000, emoji: "🌋", description: "Northern lights and landscapes", rating: "4.9" },
  { id: 54, name: "Hanoi", country: "Vietnam", price: 28000, emoji: "🏮", description: "Street food and old quarters", rating: "4.8" },
  { id: 55, name: "Ho Chi Minh City", country: "Vietnam", price: 30000, emoji: "🏙️", description: "Markets and vibrant city life", rating: "4.7" },
  { id: 56, name: "Kuala Lumpur", country: "Malaysia", price: 32000, emoji: "🏙️", description: "Petronas Towers and shopping", rating: "4.8" },
  { id: 57, name: "Colombo", country: "Sri Lanka", price: 22000, emoji: "🌴", description: "Coastal views and local culture", rating: "4.6" },
  { id: 58, name: "Kyoto", country: "Japan", price: 62000, emoji: "⛩️", description: "Traditional temples and gardens", rating: "4.9" },
  { id: 59, name: "Beijing", country: "China", price: 58000, emoji: "🏯", description: "Historic landmarks and palaces", rating: "4.8" },
  { id: 60, name: "Lucerne", country: "Switzerland", price: 88000, emoji: "🏞️", description: "Lakes and beautiful mountain views", rating: "4.9" }
];


const readSaved = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [trips, setTrips] = useState(() => readSaved("wanderway_trips", []));
  const [expenses, setExpenses] = useState(() => readSaved("wanderway_expenses", []));
  const [favourites, setFavourites] = useState(() => readSaved("wanderway_favourites", []));
  const [tripName, setTripName] = useState("");
  const [tripPlace, setTripPlace] = useState("Manali");
  const [tripStart, setTripStart] = useState("");
  const [tripEnd, setTripEnd] = useState("");
  const [expenseName, setExpenseName] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseCategory, setExpenseCategory] = useState("Food");

  React.useEffect(() => localStorage.setItem("wanderway_trips", JSON.stringify(trips)), [trips]);
  React.useEffect(() => localStorage.setItem("wanderway_expenses", JSON.stringify(expenses)), [expenses]);
  React.useEffect(() => localStorage.setItem("wanderway_favourites", JSON.stringify(favourites)), [favourites]);

  const totalExpenses = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
  const ongoingTrips = trips.filter(t => t.status === "Ongoing").length;
  const completedTrips = trips.filter(t => t.status === "Completed").length;
  const filteredDestinations = destinations.filter(place =>
    (place.name + " " + place.country).toLowerCase().includes(search.toLowerCase())
  );

  const addTrip = (e) => {
    e.preventDefault();
    if (!tripName.trim() || !tripStart || !tripEnd) return;
    setTrips([...trips, {
      id: Date.now(), name: tripName.trim(), place: tripPlace,
      start: tripStart, end: tripEnd, status: "Planned"
    }]);
    setTripName(""); setTripStart(""); setTripEnd("");
  };

  const addExpense = (e) => {
    e.preventDefault();
    if (!expenseName.trim() || !expenseAmount || Number(expenseAmount) <= 0) return;
    setExpenses([...expenses, {
      id: Date.now(), name: expenseName.trim(), amount: Number(expenseAmount),
      category: expenseCategory, date: new Date().toISOString().slice(0, 10)
    }]);
    setExpenseName(""); setExpenseAmount("");
  };

  const toggleFavourite = (id) => {
    setFavourites(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  };

  const menu = [
    ["Dashboard", "▦"], ["Explore Places", "🌍"], ["My Trips", "✈️"],
    ["Expenses", "₹"], ["Favourites", "♥"], ["Trip Calendar", "📅"],
    ["Help & Guide", "❔"]
  ];

  const helpNote = (title, message) => (
    <div style={{
      background: "#eef7ff", border: "1px solid #cfe5f7", borderRadius: "10px",
      padding: "14px 16px", margin: "14px 0 20px", color: "#24445c"
    }}>
      <strong style={{display: "block", marginBottom: "5px"}}>💡 {title}</strong>
      <span>{message}</span>
    </div>
  );

  const destinationCards = (items) => (
    <div className="destination-grid">
      {items.map(place => (
        <article className="destination-card" key={place.id}>
          <div className="destination-image">
            <span>{place.emoji}</span>
            <button className="heart" onClick={() => toggleFavourite(place.id)}
              aria-label="Toggle favourite">
              {favourites.includes(place.id) ? "♥" : "♡"}
            </button>
          </div>
          <div className="destination-info">
            <div className="place-heading">
              <h3>{place.name}</h3><span>★ {place.rating}</span>
            </div>
            <p>{place.country} · {place.description}</p>
            <div className="place-bottom">
              <strong>₹{place.price.toLocaleString("en-IN")}</strong>
              <button onClick={() => {
                setTripPlace(place.name);
                setActivePage("My Trips");
              }}>Plan Trip</button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );

  const tripCards = (items) => items.length === 0
    ? <p className="empty-message">Nothing here yet. Add a trip using the form above.</p>
    : items.map(trip => (
      <div className="list-card" key={trip.id}>
        <span>✈️</span>
        <div>
          <h3>{trip.name}</h3>
          <p>📍 {trip.place} · {trip.start} to {trip.end}</p>
          <p><b>Status:</b> {trip.status}</p>
        </div>
        {trip.status === "Planned" && <button className="status-button" onClick={() =>
          setTrips(old => old.map(t => t.id === trip.id ? {...t, status: "Ongoing"} : t))
        }>Start Trip</button>}
        {trip.status === "Ongoing" && <button className="status-button" onClick={() =>
          setTrips(old => old.map(t => t.id === trip.id ? {...t, status: "Completed"} : t))
        }>End Trip</button>}
        <button onClick={() => setTrips(old => old.filter(t => t.id !== trip.id))}>Delete</button>
      </div>
    ));

  let pageContent;

  if (activePage === "Dashboard") {
    pageContent = <>
      {helpNote("Getting started", "Start in Explore Places to find a destination. Save places with the heart button, then open My Trips to create your travel plan.")}
      <section className="welcome">
        <div>
          <p>YOUR NEXT ADVENTURE STARTS HERE</p>
          <h1>Explore the world<br />with WanderWay!</h1>
          <p>Plan trips, discover beautiful destinations and manage<br />your travel expenses in one place.</p>
          <button onClick={() => setActivePage("Explore Places")}>Explore Destinations →</button>
        </div>
        <div className="welcome-emoji">🌍✈️</div>
      </section>
      <div className="stats">
        <div className="stat-card"><span>🌍</span><p>Destinations</p><h2>{destinations.length}+</h2></div>
        <div className="stat-card"><span>🧳</span><p>Total Trips</p><h2>{trips.length}</h2></div>
        <div className="stat-card"><span>💰</span><p>Total Expenses</p><h2>₹{totalExpenses.toLocaleString("en-IN")}</h2></div>
      </div>
      <div className="section">
        <div className="section-heading"><h2>Popular Destinations</h2><button onClick={() => setActivePage("Explore Places")}>View all →</button></div>
        {destinationCards(destinations.slice(0, 3))}
      </div>
      <div className="section">
        <h2>Your Trip Summary</h2>
        <p>{ongoingTrips} ongoing · {completedTrips} completed · {trips.length - ongoingTrips - completedTrips} planned</p>
      </div>
    </>;
  } else if (activePage === "Explore Places") {
    pageContent = <div className="section">
      <h2>Explore Beautiful Destinations</h2>
      <p>Discover {destinations.length} destinations around the world and plan your next journey.</p>
      {helpNote("How to explore", "Type a place or country in the search box. Tap the heart to save a favourite. Select Plan Trip to open My Trips with that destination selected.")}
      <input className="search" placeholder="Search destination or country..." value={search} onChange={e => setSearch(e.target.value)} />
      {destinationCards(filteredDestinations)}
      {filteredDestinations.length === 0 && <p>No destinations found.</p>}
    </div>;
  } else if (activePage === "My Trips") {
    pageContent = <div className="section">
      <h2>My Trips</h2><p>Create and manage your travel plans. Start a trip when your journey begins and end it when completed.</p>
      {helpNote("How to manage a trip", "Enter a trip name, choose a destination, select start and end dates, then press Add Trip. When the journey begins choose Start Trip. When it is finished choose End Trip. Use Delete only when you want to remove a trip.")}
      <p><b>Example:</b> Trip name: Family Holiday · Destination: Munnar · Choose your travel dates.</p>
      <form className="form-card" onSubmit={addTrip}>
        <input required placeholder="Trip name" value={tripName} onChange={e => setTripName(e.target.value)} />
        <select value={tripPlace} onChange={e => setTripPlace(e.target.value)}>
          {destinations.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
        </select>
        <label>Start date <input required type="date" value={tripStart} onChange={e => setTripStart(e.target.value)} /></label>
        <label>End date <input required type="date" min={tripStart || undefined} value={tripEnd} onChange={e => setTripEnd(e.target.value)} /></label>
        <button type="submit">＋ Add Trip</button>
      </form>
      <h3 className="subheading">All Trips</h3>
      {tripCards(trips)}
    </div>;
  } else if (activePage === "Expenses") {
    pageContent = <div className="section">
      <h2>Travel Expenses</h2><p>Record your spending and keep track of your travel budget.</p>
      {helpNote("How to add an expense", "Enter what you paid for, type the amount in rupees, choose a category such as Food or Transport, and press Add Expense. Your total updates automatically.")}
      <p><b>Example:</b> Description: Lunch · Amount: 250 · Category: Food.</p>
      <div className="expense-total"><p>Total Expenses</p><h1>₹{totalExpenses.toLocaleString("en-IN")}</h1></div>
      <form className="form-card" onSubmit={addExpense}>
        <input required placeholder="Expense description" value={expenseName} onChange={e => setExpenseName(e.target.value)} />
        <input required type="number" min="1" placeholder="Amount (₹)" value={expenseAmount} onChange={e => setExpenseAmount(e.target.value)} />
        <select value={expenseCategory} onChange={e => setExpenseCategory(e.target.value)}>
          {["Food", "Transport", "Hotel", "Shopping", "Activities", "Other"].map(x => <option key={x}>{x}</option>)}
        </select>
        <button type="submit">＋ Add Expense</button>
      </form>
      <h3 className="subheading">Expense History</h3>
      {expenses.length === 0 ? <p>No expenses added yet.</p> : expenses.map(item => (
        <div className="list-card" key={item.id}>
          <span>💳</span><div><h3>{item.name}</h3><p>{item.category} · {item.date}</p></div>
          <strong>₹{item.amount.toLocaleString("en-IN")}</strong>
          <button onClick={() => setExpenses(old => old.filter(x => x.id !== item.id))}>Delete</button>
        </div>
      ))}
    </div>;
  } else if (activePage === "Favourites") {
    const savedPlaces = destinations.filter(p => favourites.includes(p.id));
    pageContent = <div className="section">
      <h2>My Favourite Places</h2><p>Your saved destinations, all in one place.</p>
      {helpNote("How favourites work", "Go to Explore Places and tap the heart on any destination. Open Favourites to see your saved places. Tap the heart again to remove a place.")}
      {savedPlaces.length ? destinationCards(savedPlaces) : <p>No favourites yet. Open Explore Places and tap the heart icon to save a destination.</p>}
    </div>;
  } else if (activePage === "Trip Calendar") {
    const sortedTrips = [...trips].sort((a, b) => a.start.localeCompare(b.start));
    pageContent = <div className="section">
      <h2>Trip Calendar</h2><p>See the dates and status of your planned journeys.</p>
      {helpNote("How to read your calendar", "Every trip you add in My Trips appears here, ordered by its start date. Check the destination, travel dates and current status. To change a trip, return to My Trips.")}
      {sortedTrips.length === 0 ? <p>No trips in your calendar yet. Open My Trips and add your first trip.</p> :
        sortedTrips.map(trip => (
          <div className="calendar-card" key={trip.id}>
            <div className="calendar-date"><strong>{new Date(trip.start + "T00:00:00").getDate()}</strong><span>{new Date(trip.start + "T00:00:00").toLocaleString("en", {month: "short"})}</span></div>
            <div><h3>{trip.name}</h3><p>{trip.place} · {trip.start} to {trip.end} · {trip.status}</p></div>
          </div>
        ))}
    </div>;
  } else {
    pageContent = <div className="section">
      <h2>Welcome to the WanderWay Help Guide</h2>
      <p>Follow these simple steps to use the travel planner. You can return to this guide whenever you need help.</p>
      <div style={{background:"#f7fbff", border:"1px solid #d8e7f2", borderRadius:"12px", padding:"18px", margin:"16px 0"}}>
        <h3>1. Dashboard — Your starting page</h3>
        <p>See the number of destinations, your trips and your recorded expenses. Use Explore Destinations to begin finding a place.</p>
      </div>
      <div style={{background:"#f7fbff", border:"1px solid #d8e7f2", borderRadius:"12px", padding:"18px", margin:"16px 0"}}>
        <h3>2. Explore Places — Find somewhere to visit</h3>
        <p>Search by destination name or country. Each card shows a short description, rating and estimated price. Press the heart to save a place, or Plan Trip to use it when creating a trip.</p>
      </div>
      <div style={{background:"#f7fbff", border:"1px solid #d8e7f2", borderRadius:"12px", padding:"18px", margin:"16px 0"}}>
        <h3>3. Favourites — Keep places you like</h3>
        <p>Saved places appear here. To remove one, press its heart again in Explore Places or here.</p>
      </div>
      <div style={{background:"#f7fbff", border:"1px solid #d8e7f2", borderRadius:"12px", padding:"18px", margin:"16px 0"}}>
        <h3>4. My Trips — Create and update your plans</h3>
        <p>Give your trip a name, choose a destination, select a start date and end date, then press Add Trip. When your travel starts, press Start Trip. When it is over, press End Trip. Press Delete to remove a trip.</p>
        <p><b>Example:</b> Name: Weekend in Ooty · Destination: Ooty · Select your start and end dates.</p>
      </div>
      <div style={{background:"#f7fbff", border:"1px solid #d8e7f2", borderRadius:"12px", padding:"18px", margin:"16px 0"}}>
        <h3>5. Expenses — Record your spending</h3>
        <p>Enter an expense description, amount in rupees and category, then press Add Expense. The total is calculated for all entries. Use Delete to remove an incorrect entry.</p>
        <p><b>Example:</b> Lunch · ₹250 · Food.</p>
      </div>
      <div style={{background:"#f7fbff", border:"1px solid #d8e7f2", borderRadius:"12px", padding:"18px", margin:"16px 0"}}>
        <h3>6. Trip Calendar — Check your travel dates</h3>
        <p>Trips added in My Trips appear here in start-date order. The calendar helps you check when each trip is planned and whether it is Planned, Ongoing or Completed.</p>
      </div>
      <div style={{background:"#fff8e8", border:"1px solid #f1dfb5", borderRadius:"12px", padding:"18px", margin:"16px 0"}}>
        <h3>Helpful tips</h3>
        <ul>
          <li>Fill in all required fields before adding a trip or expense.</li>
          <li>For a trip, the end date must not be earlier than the start date.</li>
          <li>Enter an expense amount greater than zero.</li>
          <li>Your trips, expenses and favourites are saved in this browser using local storage.</li>
          <li>If a list is empty, follow the instruction shown on that page to add your first item.</li>
        </ul>
      </div>
    </div>;
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h1 className="logo">Wander<span>Way</span> 🌍</h1>
        <p className="menu-title">MENU</p>
        {menu.map(([label, icon]) => (
          <button key={label} className={`menu-item ${activePage === label ? "active" : ""}`} onClick={() => {setActivePage(label); setSearch("");}}>
            <span>{icon}</span>{label}
          </button>
        ))}
        <div className="sidebar-bottom"><h3>✈ Keep Exploring!</h3><p>Every journey begins with a plan. Make your next trip memorable with WanderWay.</p></div>
      </aside>
      <main className="main">
        <header className="topbar">
          <div><h2>{activePage}</h2><p>Plan your journey. Create memories.</p></div>
          <div className="profile"><span>👤</span><div><b>Traveler</b><small>Welcome to WanderWay</small></div></div>
        </header>
        {pageContent}
        <footer>© 2026 WanderWay · Your personal travel planner</footer>
      </main>
    </div>
  );
}
