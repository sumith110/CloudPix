
type PhotoCardProps = {
  id: number;
  name: string;
  date: string;
  image: string;
  onView: () => void;
  onDelete: () => void;
};

function PhotoCard({
  name,
  date,
  image,
  onView,
  onDelete,
}: PhotoCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition">

      {/* Click image to preview */}
      <button
        onClick={onView}
        className="block w-full text-left"
      >
        <img
          src={image}
          alt={name}
          className="w-full h-52 object-cover"
        />
      </button>

      <div className="p-4 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-gray-800">{name}</h3>
          <p className="text-sm text-gray-400 mt-1">{date}</p>
        </div>

        <button
          onClick={onDelete}
          title="Delete photo"
          className="text-gray-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default PhotoCard;
