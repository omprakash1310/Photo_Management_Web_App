import { useParams, Link, useNavigate } from "react-router-dom";

function PhotoDetailsPage({ photos }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const photo = photos.find((item) => String(item.id) === String(id));

  if (!photo) {
    return (
      <div className="page">
        <header className="header">
          <h1>Photo Management App</h1>
        </header>
        <main className="content">
          <p className="empty-text">Photo not found.</p>
          <Link to="/gallery" className="btn">
            Back to gallery
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="header">
        <h1>Photo Management App</h1>
        <nav>
          <Link to="/" className="nav-link">
            Upload
          </Link>
          <Link to="/gallery" className="nav-link">
            Gallery
          </Link>
        </nav>
      </header>

      <main className="content">
        <button className="btn btn-back" onClick={() => navigate("/gallery")}>
          ← Back to gallery
        </button>

        <div className="details-layout">
          <div className="details-image-wrapper">
            <img src={photo.url} alt={photo.title} className="details-image" />
          </div>
          <div className="details-text">
            <h2>{photo.title}</h2>
            <p>{photo.description}</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default PhotoDetailsPage;
