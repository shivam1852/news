export default function NewsItems ({ pic, title, source, date, description, url }) {
    return (
        <div className='col-xl-3 col-lg-4 col-md-6 col-sm-6 pb-4'>
            <div className="card h-100 shadow">
                <img
                    src={pic || "https://via.placeholder.com/300x200?text=No+Image"}
                    height={200}
                    className="card-img-top"
                    alt={title || "news"}
                />

                <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{title || "No Title Available"}</h5>

                    <div className='source'>
                        <p><b>{source || "Unknown"}</b></p>
                        <p>{new Date(date).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                        })}</p>
                    </div>

                    <p className="card-text">
                        {description ? description.slice(0, 120) + '...' : "No Description Available"}
                    </p>

                    <a
                        href={url}
                        target='_blank'
                        rel="noreferrer"
                        className="btn btn-success mt-auto"
                        onClick={(e) => {
                            if (!url) e.preventDefault()
                        }}
                    >
                        Read Full Article
                    </a>
                </div>
            </div>
        </div>
    )
}