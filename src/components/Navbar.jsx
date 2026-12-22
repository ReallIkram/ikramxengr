import React, { useState } from "react";
import { searchPortfolio } from "../data/portfolioData";
import { FaMoon, FaSun } from "react-icons/fa";
import logo from "../assets/IkramUllah.jpg";
import { useTheme } from "../Context/ThemeContext";
import { Link } from "react-router-dom";

function Navbar() {
  // Safe destructuring with fallback to prevent undefined crashes
  const { bg, setbg } = useTheme() || { bg: false, setbg: () => {} };

  const [query, setQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const results = searchPortfolio(query);
  const hrefFor = (result) => result.path !== undefined
    ? import.meta.env.BASE_URL + result.path
    : import.meta.env.BASE_URL + "#" + result.id;

  const submitSearch = (event) => {
    event.preventDefault();
    if (!query.trim()) {
      setShowResults(false);
      return;
    }
    if (results.length === 1 || (results.length > 1 && results[0].score >= 75 && results[0].score > results[1].score)) {
      setShowResults(false);
      window.location.assign(hrefFor(results[0]));
      return;
    }
    setShowResults(true);
  };

  const changeTheme = () => {
    setbg(!bg);
  };

  return (
    <nav
      className={`navbar navbar-expand-lg sticky-top shadow-sm px-3 py-2 transition-all ${
        bg ? "navbar-dark bg-dark" : "navbar-light bg-white"
      }`}
      style={{ transition: "background-color 0.3s ease, color 0.3s ease" }}
    >
      <div className="container-fluid container-xl">
        
        {/* BRAND / LOGO AREA */}
        <a
          className="navbar-brand d-flex align-items-center gap-2 fw-bold text-decoration-none"
          href="#"
        >
          <img
            src={logo}
            alt="Ikram Ullah Logo"
            width="42"
            height="42"
            className="rounded-circle object-fit-cover border"
            style={{ borderColor: bg ? "#444" : "#ddd" }}
          />
          <div className="d-flex flex-column lh-1">
            <span className="fs-5 tracking-tight">Ikram Ullah</span>
            <small
              className={`fw-normal fs-7 ${
                bg ? "text-light opacity-75" : "text-muted"
              }`}
            >
              Software Engineer
            </small>
          </div>
        </a>

        {/* MOBILE ACTIONS CONTAINER (Keeps theme switch next to burger icon on mobile) */}
        <div className="d-flex align-items-center gap-2 d-lg-none ms-auto me-2">
          <button
            type="button"
            onClick={changeTheme}
            className={`btn rounded-circle d-flex align-items-center justify-content-center border-0 ${
              bg ? "btn-outline-light text-warning" : "btn-outline-dark text-primary"
            }`}
            style={{ width: "38px", height: "38px" }}
            aria-label="Toggle theme"
          >
            {bg ? <FaSun size={18} /> : <FaMoon size={18} />}
          </button>
        </div>

        {/* MOBILE HAMBURGER TOGGLE */}
        <button
          className="navbar-toggler border-0 shadow-none p-2"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#portfolioNavbar"
          aria-controls="portfolioNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* COLLAPSIBLE NAVBAR CONTENT */}
        <div className="collapse navbar-collapse" id="portfolioNavbar">
          
          {/* CENTERED NAV LINKS */}
          <ul className="navbar-nav mx-auto mb-3 mb-lg-0 gap-1 gap-lg-3 pt-3 pt-lg-0 text-center text-lg-start">
            <li className="nav-item">
              <Link className="nav-link active fw-semibold px-3 py-2 rounded" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-semibold px-3 py-2 rounded" href={`${import.meta.env.BASE_URL}#skills`}>
                Skills
              </a>
            </li>
            <li className="nav-item">
              {/* <a className="nav-link fw-semibold px-3 py-2 rounded" href="#">
                Security
              </a> */}
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-semibold px-3 py-2 rounded" to={'/aboutme'}>
                About Me
              </Link>
            </li>
          </ul>

          {/* RIGHT SIDE ACTIONS */}
          <div className="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-3">
            
            {/* RESPONSIVE SEARCH BAR */}
            <form onSubmit={submitSearch} onKeyDown={(event) => { if (event.key === "Escape") setShowResults(false); }} className="d-flex position-relative mx-auto mx-lg-0 w-100" role="search" style={{ maxWidth: "300px" }}>
              <input
                className={`form-control pe-5 rounded-pill shadow-none ${
                  bg ? "bg-secondary text-white border-0" : "bg-light text-dark"
                }`}
                type="search"
                placeholder="Search portfolio..."
                value={query}
                onChange={(event) => { setQuery(event.target.value); setShowResults(Boolean(event.target.value.trim())); }}
                onFocus={() => { if (query.trim()) setShowResults(true); }}
                aria-controls="portfolio-search-results"
                aria-expanded={showResults}
                aria-label="Search"
              />
              <button
                className="btn btn-success rounded-pill position-absolute end-0 top-0 bottom-0 px-3 z-3 h-100 d-flex align-items-center"
                type="submit"
                style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
              >
                Go
              </button>
              {showResults && (
                <div id="portfolio-search-results" className={`position-absolute top-100 end-0 mt-2 rounded-3 border shadow-lg overflow-auto ${bg ? "bg-dark border-secondary text-white" : "bg-white text-dark"}`} style={{ width: "min(340px, 85vw)", maxHeight: "340px", zIndex: 1050 }}>
                  <div className="d-flex align-items-center justify-content-between px-3 py-2 border-bottom">
                    <small role="status">{results.length ? `${results.length === 12 ? "Top " : ""}${results.length} matching results` : "No matching results"}</small>
                    <button type="button" aria-label="Close search results" className={`btn-close ${bg ? "btn-close-white" : ""}`} onClick={() => setShowResults(false)} />
                  </div>
                  {results.length ? results.map(result => (
                    <a key={result.id || result.path} href={hrefFor(result)} onClick={() => setShowResults(false)} className={`d-block text-decoration-none px-3 py-2 border-bottom ${bg ? "text-white" : "text-dark"}`}>
                      <span className="d-block small fw-semibold">{result.title}</span>
                      <small className={bg ? "text-white-50" : "text-muted"}>{result.subtitle}</small>
                    </a>
                  )) : <p className="small m-3">Try MNIST, React, Flutter, or SDN.</p>}
                </div>
              )}
            </form>

            {/* DESKTOP THEME BUTTON (Hidden on Mobile) */}
            <button
              type="button"
              onClick={changeTheme}
              className={`btn rounded-circle d-none d-lg-flex align-items-center justify-content-center shadow-sm border ${
                bg ? "btn-dark border-secondary text-warning" : "btn-light border-muted"
              }`}
              style={{
                width: "42px",
                height: "42px",
                transition: "transform 0.2s ease"
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.08)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
              aria-label="Toggle theme"
            >
              {bg ? <FaSun size={18} /> : <FaMoon size={18} />}
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;