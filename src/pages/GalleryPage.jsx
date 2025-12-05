import { Link } from "react-router-dom";

function GalleryPage({ photos }) {
  return (
    <div className="page">
      <header className="header">
        <h1>Photo Management App</h1>
        <nav>
          <Link to="/" className="nav-link">
            Upload
          </Link>
          <Link to="/gallery" className="nav-link active">
            Gallery
          </Link>
        </nav>
      </header>

      <main className="content">
        <h2 className="page-title">Gallery</h2>

        {photos.length === 0 && (
          <p className="empty-text">
            No photos yet. <Link to="/">Upload one</Link> to get started.
          </p>
        )}

        <div className="gallery-grid">
          {photos.map((photo) => (
            <Link
              key={photo.id}
              to={`/photo/${photo.id}`}
              className="photo-card"
            >
              <div className="thumb-wrapper">
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="photo-thumb"
                />
              </div>
              <div className="photo-info">
                <h3>{photo.title}</h3>
                <p>{photo.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

export default GalleryPage;
