// import { useState } from "react";

// const CLOUD_NAME = "duqlsnrkf";
// const UPLOAD_PRESET = "react_uploads";

// function UploadForm({ onAddPhoto }) {
//   const [file, setFile] = useState(null);
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [isUploading, setIsUploading] = useState(false);
//   const [error, setError] = useState("");

//   const handleFileChange = (e) => {
//     setFile(e.target.files[0] || null);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (!file) {
//       setError("Please choose an image file first.");
//       return;
//     }

//     if (!title.trim() || !description.trim()) {
//       setError("Title and description are required.");
//       return;
//     }

//     try {
//       setIsUploading(true);

//       const url = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;
//       const formData = new FormData();

//       formData.append("file", file);
//       formData.append("upload_preset", UPLOAD_PRESET);

//       const response = await fetch(url, {
//         method: "POST",
//         body: formData,
//       });

//       const data = await response.json();

//       if (!response.ok || !data.secure_url) {
//         throw new Error("Upload failed");
//       }

//       const newPhoto = {
//         id: Date.now(),
//         url: data.secure_url,
//         title: title.trim(),
//         description: description.trim(),
//       };

//       onAddPhoto(newPhoto);

//       setFile(null);
//       setTitle("");
//       setDescription("");
//       (e.target.reset && e.target.reset());
//     } catch (err) {
//       setError("Something went wrong while uploading. Please try again.");
//       console.error(err);
//     } finally {
//       setIsUploading(false);
//     }
//   };

//   return (
//     <form className="upload-form" onSubmit={handleSubmit}>
//       <div className="form-row">
//         <label className="label">Photo file</label>
//         <input type="file" accept="image/*" onChange={handleFileChange} />
//       </div>

//       <div className="form-row">
//         <label className="label">Title</label>
//         <input
//           type="text"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           placeholder="e.g. Beach sunset"
//         />
//       </div>

//       <div className="form-row">
//         <label className="label">Description</label>
//         <textarea
//           rows="3"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           placeholder="Write a short description about the photo."
//         />
//       </div>

//       {error && <p className="error-text">{error}</p>}

//       <button className="btn" type="submit" disabled={isUploading}>
//         {isUploading ? "Uploading..." : "Upload photo"}
//       </button>
//     </form>
//   );
// }

// export default UploadForm;

// import { useState } from "react";

// const CLOUD_NAME = "duqlsnrkf";
// const UPLOAD_PRESET = "react_uploads";

// function UploadForm({ onAddPhoto }) {
//   const [file, setFile] = useState(null);
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [isUploading, setIsUploading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const handleFileChange = (e) => {
//     setFile(e.target.files[0] || null);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess("");

//     if (!file) {
//       setError("Please choose an image file first.");
//       return;
//     }

//     if (!title.trim() || !description.trim()) {
//       setError("Title and description are required.");
//       return;
//     }

//     try {
//       setIsUploading(true);

//       const url = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;
//       const formData = new FormData();

//       formData.append("file", file);
//       formData.append("upload_preset", UPLOAD_PRESET);

//       const response = await fetch(url, {
//         method: "POST",
//         body: formData
//       });

//       const data = await response.json();

//       if (!response.ok || !data.secure_url) {
//         throw new Error("Upload failed");
//       }

//       const newPhoto = {
//         id: Date.now(),
//         url: data.secure_url,
//         title: title.trim(),
//         description: description.trim()
//       };

//       onAddPhoto(newPhoto);

//       setFile(null);
//       setTitle("");
//       setDescription("");

//       setSuccess("Photo uploaded successfully!");
//       setTimeout(() => setSuccess(""), 3000);

//       if (e.target.reset) e.target.reset();
//     } catch (err) {
//       setError("Something went wrong while uploading. Please try again.");
//       console.error(err);
//     } finally {
//       setIsUploading(false);
//     }
//   };

//   return (
//     <form className="upload-form" onSubmit={handleSubmit}>
//       <div className="form-row">
//         <label className="label">Photo file</label>
//         <input type="file" accept="image/*" onChange={handleFileChange} />
//       </div>

//       <div className="form-row">
//         <label className="label">Title</label>
//         <input
//           type="text"
//           placeholder="e.g. Beach sunset"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />
//       </div>

//       <div className="form-row">
//         <label className="label">Description</label>
//         <textarea
//           rows="3"
//           placeholder="Write a short description about the photo."
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//         />
//       </div>

//       {error && <p className="error-text">{error}</p>}
//       {success && <p className="success-text">{success}</p>}

//       <button className="btn" type="submit" disabled={isUploading}>
//         {isUploading ? "Uploading..." : "Upload photo"}
//       </button>
//     </form>
//   );
// }

// export default UploadForm;


import { useState } from "react";
import Toast from "./Toast";

const CLOUD_NAME = "duqlsnrkf";
const UPLOAD_PRESET = "react_uploads";

function UploadForm({ onAddPhoto }) {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0] || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!file) {
      setError("Please choose an image file first.");
      return;
    }

    if (!title.trim() || !description.trim()) {
      setError("Title and description are required.");
      return;
    }

    try {
      setIsUploading(true);

      const uploadUrl =
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", UPLOAD_PRESET);

      const response = await fetch(uploadUrl, {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (!response.ok || !data.secure_url) {
        throw new Error("Upload failed");
      }

      const newPhoto = {
        id: Date.now(),
        url: data.secure_url,
        title: title.trim(),
        description: description.trim()
      };

      onAddPhoto(newPhoto);

      setFile(null);
      setTitle("");
      setDescription("");

      // Show toast popup
      setSuccess("Image uploaded successfully!");
      setTimeout(() => setSuccess(""), 2000);

      // Reset the form if supported
      if (e.target.reset) e.target.reset();
    } catch (err) {
      setError("Something went wrong while uploading. Please try again.");
      console.error(err);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <>
      {/* Toast Popup */}
      <Toast message={success} />

      <form className="upload-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label className="label">Photo file</label>
          <input type="file" accept="image/*" onChange={handleFileChange} />
        </div>

        <div className="form-row">
          <label className="label">Title</label>
          <input
            type="text"
            placeholder="e.g. Mountain View"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-row">
          <label className="label">Description</label>
          <textarea
            rows="3"
            placeholder="Write a short description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {error && <p className="error-text">{error}</p>}

        <button className="btn" type="submit" disabled={isUploading}>
          {isUploading ? "Uploading..." : "Upload Photo"}
        </button>
      </form>
    </>
  );
}

export default UploadForm;
