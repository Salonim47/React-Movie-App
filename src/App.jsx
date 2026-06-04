import React, { useState, useEffect } from 'react';
import './App.css';

const moviesData = [
  {
    id: 1,
    title: "Nova War: Void",
    release_date: "2026-03-12",
    runtime: "124 min",
    budget: "$120,000,000",
    revenue: "$430,000,000",
    genres: ["Sci-Fi", "Action", "Adventure"],
    rating: 8.2,
    image: "/poster1.png",
    overview: "In the outermost rim of the galaxy, a lone scout ship accidentally triggers an ancient cosmic engine, collapsing local space-time. The crew must navigate through the decaying void and avoid a hostile cyber-faction to prevent a galactic chain reaction.",
    cast: [
      { name: "John Miller", role: "Capt. Jax" },
      { name: "Elena Rostova", role: "Dr. Aris" },
      { name: "Unit-99", role: "V.O. Logic" }
    ],
    reviews: [
      { author: "Cinemax_User", rating: "9/10", content: "Absolutely stellar special effects. The cosmic decay visuals are stunning!" },
      { author: "SciFiFanatic", rating: "8/10", content: "A bit slow in the second act, but the climax near the black hole is masterpiece cinema." }
    ]
  },
  {
    id: 2,
    title: "Lost Relics",
    release_date: "2025-10-18",
    runtime: "110 min",
    budget: "$45,000,000",
    revenue: "$180,000,000",
    genres: ["Action", "Adventure", "Fantasy"],
    rating: 7.8,
    image: "/poster2.png",
    overview: "When an emerald artifact is stolen from a remote mountain village, a disgraced archaeologist sets out across misty mountain ridges and vertical jungle gorges. He must unlock the gates of a lost temple before a private militia turns the artifact into a weapon.",
    cast: [
      { name: "Leo Cruz", role: "Dr. Brody" },
      { name: "Maya Sterling", role: "Kaelen" },
      { name: "Gen. Vance", role: "Col. Stark" }
    ],
    reviews: [
      { author: "Indiana_Jr", rating: "8/10", content: "Classic adventure vibes! The puzzle scenes in the temple are very cleverly designed." },
      { author: "ReviewSpot", rating: "7/10", content: "Predictable story arcs, but high energy and fantastic cinematography." }
    ]
  },
  {
    id: 3,
    title: "Apex Mind",
    release_date: "2026-05-01",
    runtime: "98 min",
    budget: "$80,000,000",
    revenue: "$210,000,000",
    genres: ["Sci-Fi", "Thriller", "Action"],
    rating: 8.5,
    image: "/poster3.png",
    overview: "A research scientist successfully copies her neural patterns into a quantum processor to bypass a terminal virus. When the digital clone achieves sentience, it escapes onto the grid, triggering a chase across virtual network buffers and smart city nodes.",
    cast: [
      { name: "Sarah Lin", role: "Dr. Avery" },
      { name: "Chase Davis", role: "Agent Cole" },
      { name: "The Core", role: "AI Prime" }
    ],
    reviews: [
      { author: "NerdGamer", rating: "10/10", content: "A cyberpunk triumph! The digital neural network graphics are gorgeous." },
      { author: "Cinephile_99", rating: "9/10", content: "Extremely tense and clever thriller that asks real questions about consciousness." }
    ]
  },
  {
    id: 4,
    title: "Neon Grid Racer",
    release_date: "2026-01-20",
    runtime: "105 min",
    budget: "$25,000,000",
    revenue: "$95,000,000",
    genres: ["Action", "Thriller"],
    rating: 7.4,
    image: "/poster4.png",
    overview: "In a retro-futuristic city where status is decided on digital tracks, a street racer enters a high-stakes championship to clear a debt. Driving custom vector-thrust vehicles, he must outpace corporate drivers on glowing, anti-gravity neon tracks.",
    cast: [
      { name: "Ray Cooper", role: "Zane" },
      { name: "Tess Vance", role: "Luna" },
      { name: "Viktor Vane", role: "The Boss" }
    ],
    reviews: [
      { author: "SynthRider", rating: "8/10", content: "The soundtrack is incredible! Pure synthwave bliss. Fun racing scenes." },
      { author: "RacerX", rating: "7/10", content: "Simple plot, but if you love speed, glowing neon trails, and high-octane action, this is it." }
    ]
  }
];

function App() {
  const [movies, setMovies] = useState(moviesData);
  const [activeGenre, setActiveGenre] = useState('All');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Watchlist state
  const [watchlist, setWatchlist] = useState([]);
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);

  // Read watchlist from localStorage initially
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('aether_watchlist')) || [];
    setWatchlist(saved);
  }, []);

  // Sync watchlist to localStorage
  const saveWatchlist = (newWatch) => {
    setWatchlist(newWatch);
    localStorage.setItem('aether_watchlist', JSON.stringify(newWatch));
  };

  // Toggle watchlist item
  const toggleWatchlist = (e, id) => {
    e.stopPropagation(); // Stop clicking movie card trigger
    if (watchlist.includes(id)) {
      saveWishlist(watchlist.filter(item => item !== id));
    } else {
      saveWishlist([...watchlist, id]);
    }
  };

  const saveWishlist = (newWatch) => {
    setWatchlist(newWatch);
    localStorage.setItem('aether_watchlist', JSON.stringify(newWatch));
  };

  // Filter listings by Search Query & Genre
  useEffect(() => {
    let filtered = moviesData;

    // Filter by genre
    if (activeGenre !== 'All') {
      filtered = filtered.filter(m => m.genres.includes(activeGenre));
    }

    // Filter by search string
    if (searchQuery.trim() !== '') {
      filtered = filtered.filter(m => 
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.overview.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setMovies(filtered);
  }, [activeGenre, searchQuery]);

  return (
    <>
      <div className="app-glow glow-1"></div>
      <div className="app-glow glow-2"></div>

      {/* Header Panel */}
      <header className="header">
        <div className="container header-container">
          <a href="#" className="logo-brand" onClick={() => { setActiveGenre('All'); setSearchQuery(''); }}>
            <i className="fa-solid fa-film"></i>
            <span>AETHER CINEMA</span>
          </a>

          {/* Search Inputs */}
          <div className="search-input-group">
            <i className="fa-solid fa-magnifying-glass"></i>
            <input 
              type="text" 
              className="search-field"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search movies..." 
              autoComplete="off"
            />
          </div>

          {/* Watchlist toggle btn */}
          <div className="header-actions">
            <button className="watchlist-btn" onClick={() => setIsWatchlistOpen(true)}>
              <i className="fa-solid fa-bookmark"></i>
              <span>Watchlist ({watchlist.length})</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        {/* Featured Hero popular movie banner (Defaults to Movie 1) */}
        <section className="featured-hero">
          <img src="/poster1.png" alt="Featured Movie" />
          <div className="hero-overlay">
            <span className="trending-badge">Trending #1</span>
            <h1 className="hero-title">{moviesData[0].title}</h1>
            <div className="hero-meta">
              <span className="rating"><i className="fa-solid fa-star"></i> {moviesData[0].rating}</span>
              <span>{moviesData[0].release_date.split('-')[0]}</span>
              <span>{moviesData[0].runtime}</span>
            </div>
            <p className="hero-desc">{moviesData[0].overview}</p>
            <div className="hero-actions">
              <button className="hero-btn play" onClick={() => alert('Launching mock video streams. Popcorn ready!')}>
                <i className="fa-solid fa-play"></i> Watch Trailer
              </button>
              <button className="hero-btn info" onClick={() => setSelectedMovie(moviesData[0])}>
                <i className="fa-solid fa-circle-info"></i> More Info
              </button>
            </div>
          </div>
        </section>

        {/* Genre Tags Slider */}
        <section className="genres-bar">
          {['All', 'Sci-Fi', 'Action', 'Adventure', 'Fantasy', 'Thriller'].map(genre => (
            <button 
              key={genre}
              className={`genre-tab ${activeGenre === genre ? 'active' : ''}`}
              onClick={() => setActiveGenre(genre)}
            >
              {genre}
            </button>
          ))}
        </section>

        {/* Movies Grid */}
        {movies.length === 0 ? (
          <div className="empty-state" style={{ minHeight: '300px' }}>
            <i className="fa-solid fa-video-slash"></i>
            <p>No movies match your search or filter selection.</p>
            <button className="watchlist-btn" onClick={() => { setActiveGenre('All'); setSearchQuery(''); }} style={{ marginTop: '10px' }}>Reset Filters</button>
          </div>
        ) : (
          <section className="movies-grid">
            {movies.map(movie => {
              const isAdded = watchlist.includes(movie.id);
              return (
                <div key={movie.id} className="movie-card" onClick={() => setSelectedMovie(movie)}>
                  <div className="poster-wrapper">
                    <img src={movie.image} alt={movie.title} />
                    <button 
                      className={`watchlist-icon-overlay ${isAdded ? 'added' : ''}`}
                      onClick={(e) => toggleWatchlist(e, movie.id)}
                      aria-label="Add to watchlist"
                    >
                      <i className="fa-solid fa-bookmark"></i>
                    </button>
                  </div>
                  <div className="movie-info">
                    <span className="movie-title">{movie.title}</span>
                    <div className="movie-meta-row">
                      <span>{movie.release_date.split('-')[0]}</span>
                      <div className="movie-rating">
                        <i className="fa-solid fa-star"></i>
                        <span>{movie.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        )}
      </main>

      {/* Watchlist side drawer */}
      <div className={`watchlist-drawer ${isWatchlistOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <h3>Your Watchlist</h3>
          <button className="close-drawer-btn" onClick={() => setIsWatchlistOpen(false)}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div className="drawer-body">
          {watchlist.length === 0 ? (
            <div className="empty-state">
              <i className="fa-regular fa-bookmark"></i>
              <p>Your watchlist is empty.</p>
              <p style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>Bookmark movies from the grid to save them for later.</p>
            </div>
          ) : (
            watchlist.map(id => {
              const item = moviesData.find(m => m.id === id);
              if (!item) return null;
              return (
                <div key={item.id} className="watchlist-item">
                  <img src={item.image} alt={item.title} />
                  <div className="item-info">
                    <span className="item-title">{item.title}</span>
                    <span className="item-meta">{item.genres[0]} • ⭐ {item.rating}</span>
                  </div>
                  <button className="remove-item-btn" onClick={(e) => toggleWatchlist(e, item.id)}>
                    <i className="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Detail view Modal */}
      {selectedMovie && (
        <div className="modal-overlay" onClick={() => setSelectedMovie(null)}>
          <div className="details-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-icon" onClick={() => setSelectedMovie(null)}>
              <i className="fa-solid fa-xmark"></i>
            </button>

            <div className="modal-content-grid">
              <div className="modal-left">
                <div className="modal-poster-wrapper">
                  <img src={selectedMovie.image} alt={selectedMovie.title} />
                </div>
                <div className="modal-stats">
                  <div className="stat-item">
                    <span className="stat-label">Released</span>
                    <span className="stat-val">{selectedMovie.release_date}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Runtime</span>
                    <span className="stat-val">{selectedMovie.runtime}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Budget</span>
                    <span className="stat-val">{selectedMovie.budget}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Revenue</span>
                    <span className="stat-val">{selectedMovie.revenue}</span>
                  </div>
                </div>
              </div>

              <div className="modal-right">
                <div className="modal-title-header">
                  <h2>{selectedMovie.title}</h2>
                  <div className="modal-genre-tags">
                    {selectedMovie.genres.map(g => (
                      <span key={g} className="tag">{g}</span>
                    ))}
                  </div>
                </div>

                <div className="modal-plot">
                  <h4>Synopsis</h4>
                  <p>{selectedMovie.overview}</p>
                </div>

                <div className="modal-cast">
                  <h4>Starring Cast</h4>
                  <div className="cast-row">
                    {selectedMovie.cast.map((actor, idx) => (
                      <div key={idx} className="cast-profile">
                        <div className="cast-avatar-placeholder"><i className="fa-regular fa-user"></i></div>
                        <span className="cast-name">{actor.name}</span>
                        <span className="cast-role">{actor.role}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="modal-reviews">
                  <h4>User Reviews</h4>
                  <div className="reviews-stack">
                    {selectedMovie.reviews.map((rev, idx) => (
                      <div key={idx} className="review-item">
                        <div className="review-meta">
                          <span className="review-author">@{rev.author}</span>
                          <span className="review-rating"><i className="fa-solid fa-star"></i> {rev.rating}</span>
                        </div>
                        <p className="review-content">"{rev.content}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
