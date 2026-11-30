
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiSearch,
  FiMapPin,
  FiArrowUpRight,
  FiCompass,
  FiSliders
} from "react-icons/fi";

import "../styles/Destinations.css";

const destinations = [
  {
    id: 1,
    name: "Bali",
    country: "Indonesia",
    region: "Asia",
    category: "Beach",
    description: "Discover tropical beaches, beautiful temples and peaceful island escapes.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&q=85"
  },
  {
    id: 2,
    name: "Swiss Alps",
    country: "Switzerland",
    region: "Europe",
    category: "Adventure",
    description: "Experience breathtaking mountains, scenic villages and alpine adventures.",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900&q=85"
  },
  {
    id: 3,
    name: "Santorini",
    country: "Greece",
    region: "Europe",
    category: "Romantic",
    description: "Enjoy stunning sunsets, whitewashed buildings and beautiful sea views.",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=900&q=85"
  },
  {
    id: 4,
    name: "Maldives",
    country: "Maldives",
    region: "Asia",
    category: "Beach",
    description: "Relax in crystal-clear waters and luxurious overwater villas.",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900&q=85"
  },
  {
    id: 5,
    name: "Dubai",
    country: "United Arab Emirates",
    region: "Middle East",
    category: "City",
    description: "Explore iconic skyscrapers, desert safaris and luxury experiences.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=85"
  },
  {
    id: 6,
    name: "Paris",
    country: "France",
    region: "Europe",
    category: "Romantic",
    description: "Discover charming streets, famous landmarks and unforgettable cuisine.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900&q=85"
  },
  {
    id: 7,
    name: "Tokyo",
    country: "Japan",
    region: "Asia",
    category: "City",
    description: "Experience a fascinating blend of modern culture and ancient traditions.",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=900&q=85"
  },
  {
    id: 8,
    name: "Swiss Lakes",
    country: "Switzerland",
    region: "Europe",
    category: "Nature",
    description: "Discover peaceful lakes, green valleys and picturesque landscapes.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900&q=85"
  },
  {
    id: 9,
    name: "Phuket",
    country: "Thailand",
    region: "Asia",
    category: "Beach",
    description: "Explore beautiful coastlines, island adventures and vibrant markets.",
    image: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=900&q=85"
  },
  {
    id: 10,
    name: "New York",
    country: "United States",
    region: "North America",
    category: "City",
    description: "Discover iconic city landmarks, entertainment and exciting city life.",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=900&q=85"
  },
  {
    id: 11,
    name: "Cape Town",
    country: "South Africa",
    region: "Africa",
    category: "Adventure",
    description: "Experience dramatic coastlines, mountain views and outdoor adventures.",
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=900&q=85"
  },
  {
    id: 12,
    name: "Queenstown",
    country: "New Zealand",
    region: "Oceania",
    category: "Adventure",
    description: "Enjoy spectacular landscapes and thrilling outdoor activities.",
    image: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=900&q=85"
  }
];

const categories = [
  "All",
  "Beach",
  "Adventure",
  "Romantic",
  "City",
  "Nature"
];

const regions = [
  "All Regions",
  "Asia",
  "Europe",
  "Middle East",
  "North America",
  "Africa",
  "Oceania"
];

function Destinations() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [region, setRegion] = useState("All Regions");

  const filteredDestinations = useMemo(() => {
    return destinations.filter((item) => {
      const searchMatch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.country.toLowerCase().includes(search.toLowerCase());

      const categoryMatch =
        category === "All" || item.category === category;

      const regionMatch =
        region === "All Regions" || item.region === region;

      return searchMatch && categoryMatch && regionMatch;
    });
  }, [search, category, region]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setRegion("All Regions");
  };

  return (
    <main className="destinations-page">

      {/* PAGE HERO */}
      <section className="destinations-hero">
        <div className="destinations-hero-overlay"></div>

        <div className="container destinations-hero-content">
          <span className="eyebrow">
            <FiCompass /> EXPLORE THE WORLD
          </span>

          <h1>
            Discover Amazing
            <span> Destinations</span>
          </h1>

          <p>
            From tropical islands to breathtaking mountains,
            find the perfect destination for your next adventure.
          </p>

          <div className="destination-hero-stats">
            <div>
              <strong>50+</strong>
              <span>Destinations</span>
            </div>
            <div>
              <strong>25+</strong>
              <span>Countries</span>
            </div>
            <div>
              <strong>100+</strong>
              <span>Experiences</span>
            </div>
          </div>
        </div>
      </section>

      {/* DESTINATION DISCOVERY */}
      <section className="section destination-discovery">
        <div className="container">

          <div className="destination-page-heading">
            <div>
              <span className="eyebrow">FIND YOUR NEXT ESCAPE</span>
              <h2 className="section-title">
                Explore Destinations
              </h2>
              <p className="section-subtitle">
                Find places that match your travel style
                and start planning your next journey.
              </p>
            </div>
          </div>

          {/* SEARCH AND FILTERS */}
          <div className="destination-filter-panel">

            <div className="destination-search">
              <FiSearch />
              <input
                type="search"
                placeholder="Search destination or country..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="destination-filter">
              <FiMapPin />
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                aria-label="Filter by region"
              >
                {regions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <button
              className="clear-filter"
              onClick={clearFilters}
              type="button"
            >
              <FiSliders /> Clear Filters
            </button>

          </div>

          {/* CATEGORY FILTERS */}
          <div className="destination-categories">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "selected" : ""}
                onClick={() => setCategory(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>

          {/* RESULTS */}
          <div className="destination-results-heading">
            <p>
              Showing <strong>{filteredDestinations.length}</strong> destinations
            </p>
          </div>

          {filteredDestinations.length > 0 ? (
            <div className="destination-page-grid">
              {filteredDestinations.map((item) => (
                <article
                  className="destination-page-card"
                  key={item.id}
                >
                  <div className="destination-page-image">
                    <img
                      src={item.image}
                      alt={`${item.name}, ${item.country}`}
                      loading="lazy"
                    />

                    <span className="destination-category-tag">
                      {item.category}
                    </span>

                    <span className="destination-region-tag">
                      {item.region}
                    </span>
                  </div>

                  <div className="destination-page-content">
                    <div className="destination-country">
                      <FiMapPin /> {item.country}
                    </div>

                    <h3>{item.name}</h3>

                    <p>{item.description}</p>

                    <Link
                      to={`/packages?destination=${encodeURIComponent(item.name)}`}
                      className="destination-explore-link"
                    >
                      Explore Packages <FiArrowUpRight />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="destination-empty">
              <FiCompass />
              <h3>No destinations found</h3>
              <p>
                Try changing your search or filters
                to discover more places.
              </p>

              <button onClick={clearFilters} type="button">
                Clear All Filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* CTA */}
      <section className="destination-cta container">
        <div>
          <span className="eyebrow">LET'S PLAN YOUR JOURNEY</span>
          <h2>Your Dream Destination Is Waiting</h2>
          <p>
            Not sure where to go? Let our travel experts
            help you find the perfect destination.
          </p>

          <Link to="/contact" className="destination-cta-button">
            Plan Your Trip <FiArrowUpRight />
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Destinations;
