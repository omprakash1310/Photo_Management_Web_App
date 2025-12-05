import { Link } from "react-router-dom";
import UploadForm from "../components/UploadForm";

function UploadPage({ onAddPhoto }) {
  return (
    <div className="page">
      <header className="header">
        <h1>Photo Management App</h1>
        <nav>
          <Link to="/" className="nav-link active">
            Upload
          </Link>
          <Link to="/gallery" className="nav-link">
            Gallery
          </Link>
        </nav>
      </header>

      <main className="content">
        <h2 className="page-title">Upload a new photo</h2>
        <p className="page-subtitle">
          Select an image, add a title and description, and it will appear in
          your gallery.
        </p>

        <UploadForm onAddPhoto={onAddPhoto} />
      </main>
    </div>
  );
}

export default UploadPage;
