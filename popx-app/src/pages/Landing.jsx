import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="text-center">
      <h1 className="text-xl font-bold mb-2">Welcome to PopX</h1>
      <p className="text-gray-500 mb-6">
        Manage your account easily.
      </p>

      <button
        onClick={() => navigate("/signup")}
        className="w-full bg-purple-600 text-white py-2 rounded-lg mb-2"
      >
        Create Account
      </button>

      <button
        onClick={() => navigate("/login")}
        className="w-full bg-gray-200 py-2 rounded-lg"
      >
        Already Registered? Login
      </button>
    </div>
  );
}