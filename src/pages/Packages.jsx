
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  FiSearch,
  FiMapPin,
  FiClock,
  FiArrowUpRight,
  FiSliders,
  FiStar
} from "react-icons/fi";

import "../styles/Packages.css";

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
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&auto=format&fit=crop&q=80",
    description: "Explore beautiful beaches, tropical temples and peaceful island resorts."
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
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900&auto=format&fit=crop&q=80",
    description: "Discover stunning mountain views, scenic train rides and alpine villages."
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
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=900&auto=format&fit=crop&q=80",
    description: "Enjoy sunset views, whitewashed villages and unforgettable island moments."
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
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900&auto=format&fit=crop&q=80",
    description: "Relax in an island paradise with turquoise waters and luxury stays."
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
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&auto=format&fit=crop&q=80",
    description: "Experience iconic landmarks, desert adventures and modern attractions."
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
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=900&auto=format&fit=crop&q=80",
    description: "Explore traditional temples, vibrant streets and Japanese food culture."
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
    image: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=900&auto=format&fit=crop&q=80",
    description: "Discover tropical beaches, island tours and beautiful coastal scenery."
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
    image: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=900&auto=format&fit=crop&q=80",
    description: "Enjoy dramatic landscapes, outdoor activities and mountain experiences."
  }
];

const categories = ["All", "Beach", "Adventure", "Romantic", "City", "Culture"];

function Packages() {
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || searchParams.get("destination") || ""
  );
  const [category, setCategory] = useState("All");
  const [budget, setBudget] = useState("all");
  const [duration, setDuration] = useState("all");
  const [sort, setSort] = useState("recommended");

  const filteredPackages = useMemo(() => {
    let result = packages.filter((item) => {
      const searchMatch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.destination.toLowerCase().includes(search.toLowerCase());

      const categoryMatch =
        category === "All" || item.category === category;

      const budgetMatch =
        budget === "all" ||
        (budget === "under50000" && item.price < 50000) ||
        (budget === "50000to80000" && item.price >= 50000 && item.price <= 80000) ||
        (budget === "above80000" && item.price > 80000);

      const durationMatch =
        duration === "all" ||
        (duration === "short" && item.duration <= 4) ||
        (duration === "medium" && item.duration >= 5 && item.duration <= 6) ||
        (duration === "long" && item.duration >= 7);

      return searchMatch && categoryMatch && budgetMatch && durationMatch;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [search, category, budget, duration, sort]);

  const formatPrice = (price) =>
    `₹${price.toLocaleString("en-IN")}`;

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setBudget("all");
    setDuration("all");
    setSort("recommended");
  };

  return (
    <main className="packages-page">
      <section className="packages-hero">
        <div className="packages-hero-overlay">
          <div className="container packages-hero-content">
            <span className="packages-eyebrow">EXPLORE THE WORLD</span>
            <h1>Find Your Perfect <span>Getaway</span></h1>
            <p>
              Discover handpicked travel experiences and make your next
              journey unforgettable.
            </p>
            <div className="packages-hero-stats">
              <div><strong>50+</strong><span>Travel Experiences</span></div>
              <div><strong>25+</strong><span>Destinations</span></div>
              <div><strong>4.9/5</strong><span>Traveler Rating</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="container section packages-section">
        <div className="packages-heading">
          <div>
            <span className="packages-eyebrow">CURATED FOR YOU</span>
            <h2 className="section-title">Explore Our Packages</h2>
            <p className="section-subtitle">
              Choose an experience that matches your travel style and budget.
            </p>
          </div>
        </div>

        <div className="packages-layout">
          <aside className="package-filters">
            <div className="filter-heading">
              <h3><FiSliders /> Filters</h3>
              <button type="button" onClick={clearFilters}>Clear all</button>
            </div>

            <div className="filter-group">
              <label htmlFor="package-search">Search packages</label>
              <div className="package-search-box">
                <FiSearch />
                <input
                  id="package-search"
                  type="text"
                  placeholder="Search destination..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="filter-group">
              <h4>Travel Style</h4>
              <div className="package-category-list">
                {categories.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={category === item ? "active" : ""}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <label htmlFor="budget-filter">Budget</label>
              <select
                id="budget-filter"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              >
                <option value="all">Any budget</option>
                <option value="under50000">Under ₹50,000</option>
                <option value="50000to80000">₹50,000 – ₹80,000</option>
                <option value="above80000">Above ₹80,000</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="duration-filter">Duration</label>
              <select
                id="duration-filter"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              >
                <option value="all">Any duration</option>
                <option value="short">1–4 days</option>
                <option value="medium">5–6 days</option>
                <option value="long">7+ days</option>
              </select>
            </div>
          </aside>

          <div className="packages-results">
            <div className="packages-results-top">
              <p>
                Showing <strong>{filteredPackages.length}</strong> packages
              </p>

              <div className="package-sort">
                <label htmlFor="package-sort">Sort by:</label>
                <select
                  id="package-sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="recommended">Recommended</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {filteredPackages.length > 0 ? (
              <div className="packages-grid">
                {filteredPackages.map((item) => (
                  <article className="package-card" key={item.id}>
                    <div className="package-image">
                      <img src={item.image} alt={item.title} loading="lazy" />
                      <span className="package-category-badge">{item.category}</span>
                      <span className="package-rating">
                        <FiStar /> {item.rating}
                      </span>
                    </div>

                    <div className="package-card-content">
                      <div className="package-location">
                        <FiMapPin /> {item.destination}
                      </div>

                      <h3>{item.title}</h3>
                      <p className="package-description">{item.description}</p>

                      <div className="package-meta">
                        <span><FiClock /> {item.duration} Days</span>
                        <span><FiStar /> {item.reviews} Reviews</span>
                      </div>

                      <div className="package-card-bottom">
                        <div className="package-price">
                          <small>Starting from</small>
                          <strong>{formatPrice(item.price)}</strong>
                          <small>per person</small>
                        </div>

                        <Link to={`/packages/${item.id}`} className="package-details-link">
                          Explore <FiArrowUpRight />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="packages-empty">
                <FiSearch />
                <h3>No packages found</h3>
                <p>Try changing your search or filters to find a package.</p>
                <button type="button" onClick={clearFilters}>Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="packages-bottom-cta">
        <div className="container packages-bottom-content">
          <div>
            <span className="packages-eyebrow">YOUR JOURNEY STARTS HERE</span>
            <h2>Can't find the right package?</h2>
            <p>Tell us what you have in mind. We'll help you plan your trip.</p>
          </div>
          <Link to="/contact" className="packages-cta-button">
            Plan a Custom Trip <FiArrowUpRight />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Packages;
