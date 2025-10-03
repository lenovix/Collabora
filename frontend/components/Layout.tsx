import Link from "next/link";
import { useRouter } from "next/router";
import { Home, Folder, Star, Trash2, User, LogIn } from "lucide-react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const menuItems = [
    { href: "/", label: "Dashboard", icon: <Home size={18} /> },
    {
      href: "/explorer",
      label: "Document Explorer",
      icon: <Folder size={18} />,
    },
    { href: "/favorites", label: "Favorites", icon: <Star size={18} /> }, // ⭐ Favorites
    { href: "/trash", label: "Trash", icon: <Trash2 size={18} /> }, // 🗑️ Trash
    { href: "/profile", label: "Profile", icon: <User size={18} /> }, // 👤 Profile
    { href: "/login", label: "Login", icon: <LogIn size={18} /> },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg flex flex-col">
        <div className="p-4 border-b">
          <h1 className="text-2xl font-bold text-blue-600 tracking-tight">
            Collabora
          </h1>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const active = router.pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition ${
                  active
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Footer Sidebar */}
        <div className="p-4 border-t text-xs text-gray-400">
          © 2025 Collabora
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">

        {/* Page Content */}
        <div className="flex-1 p-6 overflow-y-auto">{children}</div>
      </main>
    </div>
  );
}
