import { useState } from "react";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user && user.email === email && user.password === password) {
      navigate("/profile");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">
        Sign in to your account
      </h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        className="w-full p-2 border mb-2 rounded"
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
        className="w-full p-2 border mb-2 rounded"
      />

      <Button text="Login" onClick={handleLogin} />
    </div>
  );
}