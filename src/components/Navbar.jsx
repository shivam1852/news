import { useEffect, useState } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'

export default function Navbar () {
  const [ search, setSearch ] = useState("")
  const [ q, setQ ] = useState("India")
  const [ language, setLanguage ] = useState("hi")
  const [ searchParams ] = useSearchParams()
  const navigate = useNavigate()

  useEffect(() => {
    setQ(searchParams.get("q") || "India")
    setLanguage(searchParams.get("language") || "hi")
  }, [ searchParams ])

  const searchNews = (e) => {
    e.preventDefault()
    if (search.trim() !== "") {
      navigate(`/?q=${encodeURIComponent(search)}&language=${language}`)
      setSearch("")
    }
  }

  return (
    <nav className="navbar navbar-expand-lg bg-success sticky-top">
      <div className="container-fluid">
        <Link
          className="navbar-brand text-light fw-bold"
          to={`/?q=India&language=${language}`}
          title="Go to home"
        >
          📰 NewsApp
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link text-light" to={`/?q=Politics&language=${language}`}>
                Politics
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-light" to={`/?q=Education&language=${language}`}>
                Education
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-light" to={`/?q=Technology&language=${language}`}>
                Technology
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-light" to={`/?q=Cricket&language=${language}`}>
                Cricket
              </Link>
            </li>

            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn text-light"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                title="Select language"
              >
                Language
              </button>

              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" to={`/?q=${q}&language=en`}>
                    🇬🇧 English
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to={`/?q=${q}&language=hi`}>
                    🇮🇳 Hindi
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to={`/?q=${q}&language=fr`}>
                    🇫🇷 French
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to={`/?q=${q}&language=es`}>
                    🇪🇸 Spanish
                  </Link>
                </li>
              </ul>
            </li>
          </ul>

          <form className="d-flex" onSubmit={searchNews}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search News"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search"
            />

            <button className="btn btn-primary" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  )
}