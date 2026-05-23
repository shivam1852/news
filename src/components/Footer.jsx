export default function Footer () {
  return (
    <footer className='bg-dark text-light text-center p-3 mt-4'>
      <div className="container-fluid">
        <p className="mb-2">
          <strong>NewsApp</strong> - Your Daily News Source
        </p>
        <p className="mb-0">
          © {new Date().getFullYear()} NewsApp.com. All rights reserved. |
          Powered by <a href="https://newsapi.org" target="_blank" rel="noreferrer" style={{ color: '#28a745', textDecoration: 'none' }}>
            NewsAPI
          </a>
        </p>
      </div>
    </footer>
  )
}