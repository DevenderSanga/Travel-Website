
import { Link, useParams } from "react-router-dom";
import {
  FiMapPin,
  FiClock,
  FiStar,
  FiCheckCircle,
  FiXCircle,
  FiArrowLeft,
  FiArrowUpRight,
  FiCalendar,
  FiUsers
} from "react-icons/fi";

import "../styles/PackageDetails.css";

const packages = [
  {
    id: 1,
    title: "Bali Tropical Escape",
    destination: "Bali, Indonesia",
    category: "Beach",
    duration: 6,
    price: 45999,
    rating: 4.9,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1400&auto=format&fit=crop&q=85",
    description: "Explore beautiful beaches, tropical temples and peaceful island resorts.",
    longDescription: "Discover the magic of Bali with a relaxing journey through tropical beaches, ancient temples, lush rice terraces and vibrant local culture. This carefully planned escape combines relaxation, sightseeing and unforgettable island experiences.",
    highlights: [
      "Visit the iconic Tanah Lot Temple",
      "Explore the beautiful Tegallalang Rice Terraces",
      "Enjoy a relaxing beach day in Nusa Dua",
      "Discover traditional Balinese culture",
      "Experience a memorable island sunset"
    ],
    inclusions: [
      "5 nights accommodation",
      "Daily breakfast",
      "Airport transfers",
      "Sightseeing as mentioned in the itinerary",
      "Professional local guide",
      "Selected activities"
    ],
    exclusions: [
      "International flight tickets",
      "Personal expenses",
      "Travel insurance",
      "Meals not mentioned",
      "Optional activities"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Bali",
        description: "Arrive at Bali airport, meet your representative and transfer to your hotel. Spend the rest of the day relaxing."
      },
      {
        day: 2,
        title: "Temple and Cultural Tour",
        description: "Visit traditional temples and discover Bali's rich heritage. Enjoy scenic views and local experiences."
      },
      {
        day: 3,
        title: "Rice Terraces and Nature",
        description: "Explore the beautiful Tegallalang Rice Terraces and enjoy the island's tropical landscapes."
      },
      {
        day: 4,
        title: "Beach Experience",
        description: "Spend the day at Bali's beautiful beaches, with time for swimming and relaxation."
      },
      {
        day: 5,
        title: "Island Leisure",
        description: "Enjoy a relaxed day exploring local markets, cafes and nearby attractions at your own pace."
      },
      {
        day: 6,
        title: "Departure",
        description: "After breakfast, check out from the hotel and transfer to the airport for your return journey."
      }
    ]
  },
  {
    id: 2,
    title: "Swiss Mountain Adventure",
    destination: "Swiss Alps, Switzerland",
    category: "Adventure",
    duration: 7,
    price: 89999,
    rating: 4.9,
    reviews: 96,
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1400&auto=format&fit=crop&q=85",
    description: "Discover stunning mountain views, scenic train rides and alpine villages.",
    longDescription: "Experience the beauty of Switzerland through its dramatic mountain landscapes, peaceful lakes and charming alpine villages. This adventure combines scenic journeys with memorable outdoor experiences.",
    highlights: [
      "Discover scenic Swiss mountain villages",
      "Enjoy spectacular alpine landscapes",
      "Explore beautiful lakeside towns",
      "Experience a scenic mountain excursion",
      "Capture unforgettable panoramic views"
    ],
    inclusions: [
      "6 nights accommodation",
      "Daily breakfast",
      "Airport transfers",
      "Sightseeing as mentioned",
      "Local tour assistance"
    ],
    exclusions: [
      "International flight tickets",
      "Visa fees",
      "Personal expenses",
      "Travel insurance",
      "Meals not mentioned"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Switzerland", description: "Arrive and transfer to your hotel. Enjoy a relaxed evening." },
      { day: 2, title: "Explore the City", description: "Discover local landmarks, shopping streets and Swiss culture." },
      { day: 3, title: "Mountain Excursion", description: "Enjoy an unforgettable mountain excursion with panoramic views." },
      { day: 4, title: "Lakeside Experience", description: "Explore a scenic Swiss lake and nearby villages." },
      { day: 5, title: "Alpine Adventure", description: "Spend the day enjoying the beautiful alpine scenery and outdoor activities." },
      { day: 6, title: "Leisure Day", description: "Enjoy free time to explore Switzerland at your own pace." },
      { day: 7, title: "Departure", description: "Transfer to the airport for your return journey." }
    ]
  },
  {
    id: 3,
    title: "Romantic Santorini",
    destination: "Santorini, Greece",
    category: "Romantic",
    duration: 5,
    price: 74999,
    rating: 4.8,
    reviews: 84,
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1400&auto=format&fit=crop&q=85",
    description: "Enjoy sunset views, whitewashed villages and unforgettable island moments.",
    longDescription: "Discover the romantic beauty of Santorini, from its famous whitewashed villages to its breathtaking sunsets and stunning coastal views. Enjoy a peaceful island escape filled with memorable experiences.",
    highlights: [
      "Explore Oia village",
      "Enjoy famous Santorini sunset views",
      "Discover beautiful coastal scenery",
      "Visit traditional island villages",
      "Enjoy relaxing leisure time"
    ],
    inclusions: [
      "4 nights accommodation",
      "Daily breakfast",
      "Airport transfers",
      "Selected sightseeing",
      "Local assistance"
    ],
    exclusions: [
      "International flights",
      "Travel insurance",
      "Personal expenses",
      "Meals not mentioned",
      "Optional activities"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Santorini", description: "Arrive on the island and transfer to your hotel." },
      { day: 2, title: "Explore Oia", description: "Discover the famous village of Oia and its beautiful architecture." },
      { day: 3, title: "Island Discovery", description: "Explore traditional villages and enjoy scenic coastal views." },
      { day: 4, title: "Leisure and Sunset", description: "Enjoy a relaxed island day and admire Santorini's famous sunset." },
      { day: 5, title: "Departure", description: "Transfer to the airport for your onward journey." }
    ]
  },
  {
    id: 4,
    title: "Maldives Luxury Retreat",
    destination: "Maldives",
    category: "Beach",
    duration: 5,
    price: 99999,
    rating: 5.0,
    reviews: 112,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1400&auto=format&fit=crop&q=85",
    description: "Relax in an island paradise with turquoise waters and luxury stays.",
    longDescription: "Escape to the Maldives for a relaxing island holiday surrounded by crystal-clear waters, white sandy beaches and beautiful tropical scenery.",
    highlights: [
      "Enjoy beautiful white sandy beaches",
      "Relax beside turquoise ocean waters",
      "Discover tropical island scenery",
      "Enjoy resort leisure experiences",
      "Experience stunning ocean sunsets"
    ],
    inclusions: [
      "4 nights accommodation",
      "Daily breakfast",
      "Airport transfers",
      "Selected resort activities"
    ],
    exclusions: [
      "International flights",
      "Travel insurance",
      "Personal expenses",
      "Meals not mentioned",
      "Optional excursions"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Maldives", description: "Arrive and transfer to your island resort." },
      { day: 2, title: "Island Relaxation", description: "Enjoy the beach and relax in the beautiful island surroundings." },
      { day: 3, title: "Ocean Experience", description: "Discover the turquoise waters and enjoy selected resort activities." },
      { day: 4, title: "Leisure Day", description: "Spend a peaceful day enjoying the resort and tropical scenery." },
      { day: 5, title: "Departure", description: "Transfer to the airport for your return journey." }
    ]
  },
  {
    id: 5,
    title: "Dubai City Discovery",
    destination: "Dubai, UAE",
    category: "City",
    duration: 4,
    price: 39999,
    rating: 4.7,
    reviews: 73,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1400&auto=format&fit=crop&q=85",
    description: "Experience iconic landmarks, desert adventures and modern attractions.",
    longDescription: "Explore Dubai's impressive skyline, iconic landmarks, lively shopping destinations and desert surroundings on this exciting city break.",
    highlights: [
      "Discover Dubai's iconic skyline",
      "Explore traditional markets",
      "Enjoy a desert experience",
      "Visit famous city attractions"
    ],
    inclusions: [
      "3 nights accommodation",
      "Daily breakfast",
      "Airport transfers",
      "Selected city sightseeing"
    ],
    exclusions: [
      "International flights",
      "Visa fees",
      "Personal expenses",
      "Travel insurance",
      "Meals not mentioned"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Dubai", description: "Arrive and transfer to your hotel." },
      { day: 2, title: "Dubai City Tour", description: "Discover famous landmarks and explore the city's highlights." },
      { day: 3, title: "Desert Experience", description: "Enjoy a desert excursion and discover the surrounding landscapes." },
      { day: 4, title: "Departure", description: "Enjoy breakfast and transfer to the airport." }
    ]
  },
  {
    id: 6,
    title: "Tokyo Cultural Journey",
    destination: "Tokyo, Japan",
    category: "Culture",
    duration: 6,
    price: 69999,
    rating: 4.8,
    reviews: 91,
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1400&auto=format&fit=crop&q=85",
    description: "Explore traditional temples, vibrant streets and Japanese food culture.",
    longDescription: "Discover the fascinating contrast between traditional Japanese culture and modern city life. Explore historic temples, lively neighbourhoods and local food experiences.",
    highlights: [
      "Explore traditional Japanese temples",
      "Discover vibrant Tokyo neighbourhoods",
      "Experience Japanese food culture",
      "Visit famous city attractions"
    ],
    inclusions: [
      "5 nights accommodation",
      "Daily breakfast",
      "Airport transfers",
      "Selected sightseeing"
    ],
    exclusions: [
      "International flights",
      "Visa fees",
      "Personal expenses",
      "Travel insurance",
      "Meals not mentioned"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Tokyo", description: "Arrive and transfer to your hotel." },
      { day: 2, title: "Traditional Tokyo", description: "Discover historic temples and traditional neighbourhoods." },
      { day: 3, title: "Modern Tokyo", description: "Explore the city's modern districts and famous attractions." },
      { day: 4, title: "Food and Culture", description: "Discover local cuisine and Japanese cultural experiences." },
      { day: 5, title: "Explore at Your Own Pace", description: "Enjoy free time for shopping and sightseeing." },
      { day: 6, title: "Departure", description: "Transfer to the airport for your return journey." }
    ]
  },
  {
    id: 7,
    title: "Phuket Island Explorer",
    destination: "Phuket, Thailand",
    category: "Beach",
    duration: 5,
    price: 35999,
    rating: 4.8,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=1400&auto=format&fit=crop&q=85",
    description: "Discover tropical beaches, island tours and beautiful coastal scenery.",
    longDescription: "Enjoy a tropical getaway in Phuket with beautiful beaches, island scenery, local markets and plenty of time to relax.",
    highlights: [
      "Discover Phuket's beautiful beaches",
      "Explore local markets",
      "Enjoy tropical island scenery",
      "Experience coastal viewpoints"
    ],
    inclusions: [
      "4 nights accommodation",
      "Daily breakfast",
      "Airport transfers",
      "Selected sightseeing"
    ],
    exclusions: [
      "International flights",
      "Travel insurance",
      "Personal expenses",
      "Meals not mentioned",
      "Optional activities"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Phuket", description: "Arrive and transfer to your hotel." },
      { day: 2, title: "Beach Day", description: "Enjoy Phuket's beautiful beaches and coastal surroundings." },
      { day: 3, title: "Island Discovery", description: "Explore the island and enjoy scenic viewpoints." },
      { day: 4, title: "Local Experiences", description: "Discover local markets and enjoy free time." },
      { day: 5, title: "Departure", description: "Transfer to the airport for your onward journey." }
    ]
  },
  {
    id: 8,
    title: "Queenstown Adventure",
    destination: "Queenstown, New Zealand",
    category: "Adventure",
    duration: 8,
    price: 109999,
    rating: 4.9,
    reviews: 58,
    image: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=1400&auto=format&fit=crop&q=85",
    description: "Enjoy dramatic landscapes, outdoor activities and mountain experiences.",
    longDescription: "Discover Queenstown's dramatic landscapes, beautiful lakes and mountain scenery. Enjoy a memorable journey with sightseeing, outdoor experiences and relaxing leisure time.",
    highlights: [
      "Explore beautiful mountain landscapes",
      "Enjoy scenic lake views",
      "Discover charming local areas",
      "Experience selected outdoor activities",
      "Capture stunning natural scenery"
    ],
    inclusions: [
      "7 nights accommodation",
      "Daily breakfast",
      "Airport transfers",
      "Selected sightseeing"
    ],
    exclusions: [
      "International flights",
      "Visa fees",
      "Personal expenses",
      "Travel insurance",
      "Optional activities"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Queenstown", description: "Arrive and transfer to your hotel." },
      { day: 2, title: "Queenstown Discovery", description: "Explore the town and its beautiful surroundings." },
      { day: 3, title: "Lake Experience", description: "Discover scenic lakes and enjoy the surrounding views." },
      { day: 4, title: "Mountain Adventure", description: "Enjoy a selected mountain sightseeing experience." },
      { day: 5, title: "Outdoor Experiences", description: "Explore optional outdoor activities and local attractions." },
      { day: 6, title: "Scenic Day", description: "Discover more of the region's beautiful landscapes." },
      { day: 7, title: "Leisure Day", description: "Enjoy free time to explore Queenstown at your own pace." },
      { day: 8, title: "Departure", description: "Transfer to the airport for your return journey." }
    ]
  }
];

function PackageDetails() {
  const { id } = useParams();
  const selectedPackage = packages.find((item) => item.id === Number(id));

  const formatPrice = (price) =>
    `₹${price.toLocaleString("en-IN")}`;

  if (!selectedPackage) {
    return (
      <main className="container section package-not-found">
        <h1>Package Not Found</h1>
        <p>Sorry, we couldn't find the travel package you're looking for.</p>
        <Link to="/packages" className="package-back-button">
          <FiArrowLeft /> Back to Packages
        </Link>
      </main>
    );
  }

  return (
    <main className="package-details-page">
      <section
        className="package-details-hero"
        style={{ backgroundImage: `linear-gradient(90deg, rgba(10,20,30,.78), rgba(10,20,30,.25)), url("${selectedPackage.image}")` }}
      >
        <div className="container package-details-hero-content">
          <Link to="/packages" className="package-back-link">
            <FiArrowLeft /> Back to Packages
          </Link>

          <span className="package-detail-category">{selectedPackage.category}</span>
          <h1>{selectedPackage.title}</h1>

          <div className="package-detail-hero-meta">
            <span><FiMapPin /> {selectedPackage.destination}</span>
            <span><FiClock /> {selectedPackage.duration} Days</span>
            <span><FiStar /> {selectedPackage.rating} ({selectedPackage.reviews} reviews)</span>
          </div>
        </div>
      </section>

      <section className="container section package-details-section">
        <div className="package-details-layout">
          <div className="package-details-main">
            <section className="package-info-card">
              <span className="packages-eyebrow">ABOUT THIS EXPERIENCE</span>
              <h2>{selectedPackage.title}</h2>
              <p>{selectedPackage.longDescription}</p>

              <div className="package-highlights">
                <h3>Trip Highlights</h3>
                <div className="package-highlights-grid">
                  {selectedPackage.highlights.map((highlight, index) => (
                    <div className="package-highlight" key={index}>
                      <FiCheckCircle />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="package-info-card">
              <span className="packages-eyebrow">YOUR TRAVEL PLAN</span>
              <h2>Day-by-Day Itinerary</h2>

              <div className="package-itinerary">
                {selectedPackage.itinerary.map((item) => (
                  <div className="itinerary-item" key={item.day}>
                    <div className="itinerary-day">
                      <span>DAY</span>
                      <strong>{item.day}</strong>
                    </div>
                    <div className="itinerary-content">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="package-info-card">
              <span className="packages-eyebrow">GOOD TO KNOW</span>
              <h2>Package Inclusions & Exclusions</h2>

              <div className="package-inclusions-grid">
                <div>
                  <h3><FiCheckCircle /> What's Included</h3>
                  {selectedPackage.inclusions.map((item, index) => (
                    <p className="inclusion-item" key={index}>
                      <FiCheckCircle /> {item}
                    </p>
                  ))}
                </div>

                <div>
                  <h3><FiXCircle /> What's Not Included</h3>
                  {selectedPackage.exclusions.map((item, index) => (
                    <p className="exclusion-item" key={index}>
                      <FiXCircle /> {item}
                    </p>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <aside className="package-booking-card">
            <div className="package-booking-price">
              <span>Starting from</span>
              <strong>{formatPrice(selectedPackage.price)}</strong>
              <small>per person</small>
            </div>

            <div className="package-booking-divider" />

            <div className="package-booking-meta">
              <div><FiCalendar /><span>Duration<strong>{selectedPackage.duration} Days</strong></span></div>
              <div><FiMapPin /><span>Destination<strong>{selectedPackage.destination}</strong></span></div>
              <div><FiUsers /><span>Travel style<strong>{selectedPackage.category}</strong></span></div>
              <div><FiStar /><span>Guest rating<strong>{selectedPackage.rating}/5</strong></span></div>
            </div>

            <Link
              to={`/contact?package=${encodeURIComponent(selectedPackage.title)}`}
              className="package-book-now"
            >
              Enquire About This Trip <FiArrowUpRight />
            </Link>

            <p className="package-booking-note">
              Have questions? Contact our travel team to discuss your trip.
            </p>
          </aside>
        </div>
      </section>

      <section className="package-details-cta">
        <div className="container">
          <h2>Ready to explore {selectedPackage.destination}?</h2>
          <p>Let's start planning your next unforgettable journey.</p>
          <Link
            to={`/contact?package=${encodeURIComponent(selectedPackage.title)}`}
          >
            Plan Your Trip <FiArrowUpRight />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default PackageDetails;
