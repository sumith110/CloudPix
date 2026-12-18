
import PhotoCard from "./Photocard";

type Photo = {
  id: number;
  name: string;
  date: string;
  image: string;
};

type PhotoGalleryProps = {
  photos: Photo[];
  onView: (photo: Photo) => void;
  onDelete: (id: number) => void;
};

function PhotoGallery({
  photos,
  onView,
  onDelete,
}: PhotoGalleryProps) {
  return (
    <div className="mt-8">

      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-semibold text-gray-800">
          Recent Photos
        </h2>

        <p className="text-sm text-gray-500">
          {photos.length} photos
        </p>
      </div>

      {photos.length === 0 ? (
        <p className="text-gray-500 text-center py-10">
          No photos found.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {photos.map((photo) => (
            <PhotoCard
              key={photo.id}
              id={photo.id}
              name={photo.name}
              date={photo.date}
              image={photo.image}
              onView={() => onView(photo)}
              onDelete={() => onDelete(photo.id)}
            />
          ))}
        </div>
      )}

    </div>
  );
}

export default PhotoGallery;
