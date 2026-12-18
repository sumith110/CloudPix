
type HeaderProps = {
  search: string;
  onSearchChange: (value: string) => void;
  onUpload: (files: FileList | null) => void;
};

function Header({ search, onSearchChange, onUpload }: HeaderProps) {
  return (
    <header className="flex items-center justify-between bg-white px-8 py-5 border-b border-gray-200">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          My Photos
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage and explore your photo collection.
        </p>
      </div>

      <div className="flex items-center gap-5">
        <div className="flex items-center bg-gray-100 px-4 py-2 rounded-lg">
          <span className="text-gray-400 mr-2">🔍</span>

          <input
            type="text"
            placeholder="Search photos..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="bg-transparent outline-none text-sm w-48"
          />
        </div>

        <button className="text-xl hover:bg-gray-100 p-2 rounded-full">
          🔔
        </button>

        <label className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition cursor-pointer">
          + Upload Photos

          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => {
              onUpload(e.target.files);
              e.target.value = "";
            }}
          />
        </label>
      </div>
    </header>
  );
}

export default Header;
