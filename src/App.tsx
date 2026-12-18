
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import PhotoGallery from "./components/PhotoGallery";

type Photo = {
  id: number;
  name: string;
  date: string;
  image: string;
};

const initialPhotos: Photo[] = [
  {
    id: 1,
    name: "Mountain Escape",
    date: "December 10, 2026",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
  },
  {
    id: 2,
    name: "Ocean View",
    date: "December 8, 2026",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  },
  {
    id: 3,
    name: "Forest Trails",
    date: "December 5, 2026",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b",
  },
  {
    id: 4,
    name: "City Lights",
    date: "December 2, 2026",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390",
  },
];

function App() {
  const [photos, setPhotos] = useState<Photo[]>(initialPhotos);
  const [search, setSearch] = useState("");
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [uploadMessage, setUploadMessage] = useState("");

  // Search photos
  const filteredPhotos = photos.filter((photo) =>
    photo.name.toLowerCase().includes(search.toLowerCase())
  );

  // Preview a photo
  function handleView(photo: Photo) {
    setSelectedPhoto(photo);
  }

  // Delete a photo
  function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this photo?"
    );

    if (!confirmed) return;

    setPhotos((currentPhotos) =>
      currentPhotos.filter((photo) => photo.id !== id)
    );

    if (selectedPhoto?.id === id) {
      setSelectedPhoto(null);
    }
  }

  // Upload and validate multiple photos
  function handleUpload(files: FileList | null) {
    if (!files || files.length === 0) return;

    const MAX_SIZE = 10 * 1024 * 1024;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    const existingNames = new Set(
      photos.map((photo) => photo.name.toLowerCase())
    );

    const uploadedPhotos: Photo[] = [];
    let rejected = 0;

    Array.from(files).forEach((file) => {
      const fileName = file.name.toLowerCase();

      // Check file type
      if (!allowedTypes.includes(file.type)) {
        rejected++;
        return;
      }

      // Check file size
      if (file.size > MAX_SIZE) {
        rejected++;
        return;
      }

      // Check duplicate filename
      if (existingNames.has(fileName)) {
        rejected++;
        return;
      }

      existingNames.add(fileName);

      uploadedPhotos.push({
        id: Date.now() + uploadedPhotos.length,
        name: file.name,
        date: new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
        image: URL.createObjectURL(file),
      });
    });

    // Add uploaded photos to gallery
    if (uploadedPhotos.length > 0) {
      setPhotos((currentPhotos) => [
        ...uploadedPhotos,
        ...currentPhotos,
      ]);
    }

    // Show upload result
    setUploadMessage(
      `${uploadedPhotos.length} uploaded successfully. ${rejected} rejected.`
    );
  }

  return (
    <div className="min-h-screen flex bg-gray-50">

      {/* Sidebar */}
      <Sidebar />

      <main className="flex-1 min-w-0">

        {/* Header */}
        <Header
          search={search}
          onSearchChange={setSearch}
          onUpload={handleUpload}
        />

        {/* Main Content */}
        <div className="p-8">

          <h2 className="text-xl font-semibold text-gray-800">
            Welcome to CloudPix
          </h2>

          <p className="text-gray-500 mt-2">
            Your photos, organised in one place.
          </p>

          {/* Upload Message */}
          {uploadMessage && (
            <p className="text-sm text-blue-600 mt-4">
              {uploadMessage}
            </p>
          )}

          {/* Photo Gallery */}
          <PhotoGallery
            photos={filteredPhotos}
            onView={handleView}
            onDelete={handleDelete}
          />

        </div>
      </main>

      {/* Photo Preview Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-6">

          <div className="bg-white rounded-xl overflow-hidden max-w-4xl w-full">

            {/* Modal Header */}
            <div className="flex items-center justify-between p-4">

              <div>
                <h2 className="font-semibold text-gray-800">
                  {selectedPhoto.name}
                </h2>

                <p className="text-sm text-gray-500">
                  {selectedPhoto.date}
                </p>
              </div>

              <button
                onClick={() => setSelectedPhoto(null)}
                className="text-gray-500 hover:text-black text-2xl"
                aria-label="Close preview"
              >
                &times;
              </button>

            </div>

            {/* Large Image */}
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.name}
              className="w-full max-h-[70vh] object-contain bg-black"
            />

            {/* Delete Button */}
            <div className="p-4 flex justify-end">

              <button
                onClick={() => handleDelete(selectedPhoto.id)}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm"
              >
                Delete Photo
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default App;
