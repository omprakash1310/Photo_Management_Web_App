# 📸 Photo Management App (React + Cloudinary)

A simple and clean Photo Management Web App built with **React**, where users can:

- Upload photos with a title and description  
- View all uploaded photos in a gallery  
- Click on a photo to view its full details  
- Enjoy a smooth toast popup after successful upload  
- View images hosted securely on **Cloudinary**

---

## 🚀 Features

### 🖼 Upload Page
- Upload an image file  
- Add title and description  
- Uploads the image to **Cloudinary**  
- Shows a success popup message  
- Automatically updates gallery after upload  

### 🖼 Gallery Page
- Displays all uploaded images as thumbnails  
- Shows title & description under each image  
- Clean responsive grid layout  
- Click on any image to see full details  

### 🖼 Photo Details Page
- Displays full-size image  
- Shows title & description  
- Includes “Back to Gallery” button  
- Responsive layout  


## 🧱 Project Structure

src/
│
├── components/
│ ├── UploadForm.jsx
│ └── Toast.jsx
│
├── pages/
│ ├── UploadPage.jsx
│ ├── GalleryPage.jsx
│ └── PhotoDetailsPage.jsx
│
├── App.jsx
├── main.jsx
├── styles.css


---

## 🛠 Technologies Used

- **React (Vite)**
- **React Router**
- **Cloudinary Image Upload**
- **CSS (Custom responsive styling)**

---

## 📦 Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/photo-management-app.git

cd photo-management-app

npm install

npm run dev
