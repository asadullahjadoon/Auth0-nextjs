export default function LogoutPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm text-center">
        <h1 className="text-2xl font-bold mb-4">Logout</h1>

        <p className="text-gray-600 mb-6">
          Are you sure you want to log out?
        </p>

        <a
          href="/auth/logout"
          className="block w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition mb-3"
        >
          Yes, Logout
        </a>

        <a
          href="/dashboard"
          className="block w-full border border-gray-300 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          Cancel
        </a>
      </div>
    </div>
  );
}
