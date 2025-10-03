export default function Login() {
  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-96">
        {/* Logo & Title */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold shadow">
              C
            </div>
            <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold shadow">
              B
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Collabora</h1>
          <p className="text-gray-500 text-sm mt-1">
            Document Management System
          </p>
          <p className="text-gray-500 text-sm mt-1">
            Kelola file dengan mudah, aman, dan cepat
          </p>
        </div>

        {/* Form */}
        <form className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:outline-none text-black"
          />
          <input
            type="password"
            placeholder="Password"
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-300 focus:outline-none text-black"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white p-3 rounded-lg font-medium hover:bg-blue-700 transition shadow-md"
          >
            Login
          </button>
        </form>

        {/* Extra Links */}
        <div className="flex justify-between items-center mt-4 text-sm">
          <a
            href="#"
            className="text-blue-600 hover:underline transition-colors"
          >
            Lupa password?
          </a>
        </div>
      </div>
    </div>
  );
}
