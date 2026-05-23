import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import NewsItems from "../components/NewsItems"

export default function HomePage () {
  const [ articles, setArticles ] = useState([])
  const [ loading, setLoading ] = useState(true)
  const [ error, setError ] = useState(null)
  const [ searchParams ] = useSearchParams()

  const q = searchParams.get("q") || "India"
  const language = searchParams.get("language") || "hi"

  useEffect(() => {
    const getAPIData = async () => {
      try {
        setLoading(true)
        setError(null)

        const apiKey = import.meta.env.VITE_NEWS_API_KEY

        if (!apiKey) {
          setError("API Key is not configured. Please set VITE_NEWS_API_KEY in .env file.")
          setArticles([])
          setLoading(false)
          return
        }

        const response = await fetch(
          `https://newsapi.org/v2/everything?q=${q}&language=${language}&sortBy=publishedAt&apiKey=${apiKey}`
        )

        if (!response.ok) {
          throw new Error(`API Error: ${response.status} ${response.statusText}`)
        }

        const data = await response.json()

        if (data.status === "ok") {
          setArticles(data.articles || [])
          setError(null)
        } else {
          setArticles([])
          setError(data.message || "Failed to fetch news. Please try again later.")
        }
      } catch (error) {
        console.error("Error fetching news:", error)
        setArticles([])
        setError(error.message || "An error occurred while fetching news. Please check your internet connection and try again.")
      } finally {
        setLoading(false)
      }
    }

    getAPIData()
  }, [ q, language ])

  return (
    <div className="container-fluid my-3">
      <h4 className="text-center mb-4">
        Latest News : {q}
      </h4>

      {
        loading ? (
          <div className="loading-container">
            <div className="text-center">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <h3 className="mt-3">Loading news...</h3>
            </div>
          </div>
        ) : error ? (
          <div className="error-container">
            <div className="error-icon">⚠️</div>
            <h5>Oops! Something went wrong</h5>
            <p>{error}</p>
            <button
              className="btn btn-danger mt-2"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        ) : (
          <div className="row">
            {
              articles.length > 0 ? (
                articles.map((item, index) => (
                  <NewsItems
                    key={index}
                    source={item.source?.name}
                    title={item.title}
                    description={item.description}
                    url={item.url}
                    pic={item.urlToImage}
                    date={item.publishedAt}
                  />
                ))
              ) : (
                <h3 className="text-center text-danger w-100">
                  No News Found for "{q}"
                </h3>
              )
            }
          </div>
        )
      }
    </div>
  )
}