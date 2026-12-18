
import { useState } from "react";

function Sidebar() {
  const [activeItem, setActiveItem] = useState("My Photos");

  const menuItems = [
    { name: "Overview", icon: "🏠" },
    { name: "My Photos", icon: "🖼️" },
    { name: "Albums", icon: "📁" },
    { name: "Shared with me", icon: "👥" },
    { name: "Recently Deleted", icon: "🗑️" },
  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 p-5 flex flex-col">

      {/* Logo */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-blue-600">
          CloudPix.
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Your cloud photo space
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1">
        <p className="text-xs font-semibold text-gray-400 uppercase mb-4">
          Workspace
        </p>

        <div className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveItem(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                activeItem === item.name
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </div>
      </nav>

      {/* Storage */}
      <div className="bg-gray-50 rounded-xl p-4 mt-6">
        <p className="text-sm font-semibold text-gray-800">
          Storage
        </p>

        <p className="text-xs text-gray-500 mt-2">
          2.4 GB of 10 GB used
        </p>

        <div className="w-full bg-gray-200 h-2 rounded-full mt-3">
          <div className="bg-blue-600 h-2 rounded-full w-1/4"></div>
        </div>

        <button className="text-blue-600 text-xs font-semibold mt-3">
          Upgrade Plan
        </button>
      </div>

      {/* Profile */}
      <div className="flex items-center gap-3 mt-6 pt-5 border-t">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
          S
        </div>

        <div>
          <p className="text-sm font-semibold text-gray-800">
            Sumith
          </p>
          <p className="text-xs text-gray-400">
            Free Account
          </p>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
