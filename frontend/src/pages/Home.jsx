const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <span className="inline-block bg-blue-600/20 text-blue-400 px-4 py-1 rounded-full text-sm mb-4">
          Full-Stack User Management System
        </span>

        <h1 className="text-4xl md:text-5xl font-bold mt-4">
          Secure User Management
          <span className="text-blue-500"> Made Simple</span>
        </h1>

        <p className="text-gray-300 mt-6 max-w-2xl mx-auto">
          A complete user management platform with authentication, role-based
          access control, admin dashboard, and profile management.
          Built using React, Node.js, and MongoDB.
        </p>

        <div className="flex justify-center gap-4 mt-8">
          <a
            href="/signup"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
          >
            Get Started
          </a>
          <a
            href="/login"
            className="border border-gray-500 hover:bg-white/10 px-6 py-3 rounded-lg font-semibold"
          >
            Sign In
          </a>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-100 text-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center">
            Everything you need
          </h2>
          <p className="text-gray-500 text-center mt-2">
            A production-ready user management solution
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            
            {/* Feature 1 */}
            <div className="bg-white rounded-xl shadow p-6 text-center">
              <div className="h-12 w-12 mx-auto bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-xl font-bold">
                👤
              </div>
              <h3 className="mt-4 font-semibold text-lg">
                User Management
              </h3>
              <p className="text-gray-500 mt-2 text-sm">
                Create, update, activate, and deactivate users with ease.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-xl shadow p-6 text-center">
              <div className="h-12 w-12 mx-auto bg-green-100 text-green-600 rounded-lg flex items-center justify-center text-xl font-bold">
                🔐
              </div>
              <h3 className="mt-4 font-semibold text-lg">
                Role-Based Access
              </h3>
              <p className="text-gray-500 mt-2 text-sm">
                Secure routes with admin and user roles using JWT.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-xl shadow p-6 text-center">
              <div className="h-12 w-12 mx-auto bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center text-xl font-bold">
                📊
              </div>
              <h3 className="mt-4 font-semibold text-lg">
                Admin Dashboard
              </h3>
              <p className="text-gray-500 mt-2 text-sm">
                View users, manage status, and control the system.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-gray-400 text-sm py-6">
        © {new Date().getFullYear()} UserMS — Built with MERN Stack
      </div>
    </div>
  );
};

export default Home;
