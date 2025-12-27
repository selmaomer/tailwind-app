import { Link } from "react-router-dom";

export default function NotFound() {
  return<>
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 text-gray-800 px-4">
      <h1 className="text-8xl font-extrabold mb-4 text-red-500 animate-bounce">404</h1>
      <p className="text-3xl mb-6 text-gray-700">Oops! The Page You’re Looking For Doesn’t Exist.</p>
      <Link
        to="/"
        className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full shadow-lg transition transform hover:scale-105 duration-300"
      >
        Return to Home
      </Link>
    </div>
  </>
}
