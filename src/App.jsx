import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import UploadPage from "./pages/UploadPage";
import GalleryPage from "./pages/GalleryPage";
import PhotoDetailsPage from "./pages/PhotoDetailsPage";

function App() {
  const [photos, setPhotos] = useState([]);

  const handleAddPhoto = (photo) => {
    setPhotos((prev) => [...prev, photo]);
  };

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<UploadPage onAddPhoto={handleAddPhoto} />} />
        <Route path="/gallery" element={<GalleryPage photos={photos} />} />
        <Route
          path="/photo/:id"
          element={<PhotoDetailsPage photos={photos} />}
        />
      </Routes>
    </div>
  );
}

export default App;
