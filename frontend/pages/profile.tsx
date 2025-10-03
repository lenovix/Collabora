import Layout from "@/components/Layout";
import { useState } from "react";
import { useFileStore } from "@/store/useFileStore";

export default function Profile() {
  const { files } = useFileStore();
  const [isEditing, setIsEditing] = useState(false);

  const [avatar, setAvatar] = useState<string | null>(null);
  const [name, setName] = useState("John Doe");
  const [username, setUsername] = useState("johndoe");
  const [email, setEmail] = useState("john.doe@example.com");
  const [bio, setBio] = useState("A short bio about yourself...");
  const [message, setMessage] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("Profile updated successfully!");
    setIsEditing(false);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setAvatar(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const totalFiles = files.length;
  const starredFiles = files.filter((f) => f.isStarred).length;

  return (
    <Layout>
      <div className="max-w-3xl mx-auto py-8 px-4">
        <p className="mb-6 text-gray-600">
          Manage your personal information, avatar, and preferences.
        </p>

        <div className="bg-white shadow-md rounded-xl p-6 space-y-6">
          {/* Avatar & Basic Info */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative group">
              <img
                src={avatar || "/avatar-placeholder.png"}
                alt="Avatar"
                className="w-28 h-28 rounded-full border object-cover shadow-sm transition-transform transform group-hover:scale-105"
              />
              {isEditing && (
                <label className="absolute bottom-0 right-0 bg-blue-600 text-white rounded-full p-2 cursor-pointer shadow-lg hover:bg-blue-700 transition">
                  ✎
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleAvatarChange}
                  />
                </label>
              )}
            </div>
            <div className="flex-1 text-center sm:text-left">
              <p className="font-semibold text-xl text-black">{name}</p>
              <p className="text-gray-500">@{username}</p>
              <div className="flex justify-center sm:justify-start gap-2 mt-2">
                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-black">
                  Total files: {totalFiles}
                </span>
                <span className="bg-yellow-100 px-3 py-1 rounded-full text-sm text-black">
                  Starred: {starredFiles}
                </span>
              </div>
            </div>
          </div>

          {/* Profile Info */}
          <div className="space-y-4">
            {!isEditing ? (
              <>
                <div>
                  <h3 className="text-lg font-medium text-gray-700 mb-1">
                    Profile Information
                  </h3>
                  <p className="text-black">
                    <strong>Name:</strong> {name}
                  </p>
                  <p className="text-black">
                    <strong>Username:</strong> {username}
                  </p>
                  <p className="text-black">
                    <strong>Email:</strong> {email}
                  </p>
                  <p className="text-black">
                    <strong>Bio:</strong> {bio}
                  </p>
                </div>
                <button
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </button>
              </>
            ) : (
              <form onSubmit={handleSave} className="flex flex-col gap-4">
                <div>
                  <label className="block text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border p-2 rounded focus:outline-none focus:ring focus:ring-blue-200 text-black"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full border p-2 rounded focus:outline-none focus:ring focus:ring-blue-200 text-black"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border p-2 rounded focus:outline-none focus:ring focus:ring-blue-200 text-black"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">Bio</label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full border p-2 rounded focus:outline-none focus:ring focus:ring-blue-200 text-black"
                  />
                </div>
                {message && <p className="text-green-600 text-sm">{message}</p>}
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400 transition"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>

          <hr className="border-gray-200" />

          <button className="bg-red-600 text-white p-2 rounded hover:bg-red-700 w-full transition">
            Logout
          </button>
        </div>
      </div>
    </Layout>
  );
}
