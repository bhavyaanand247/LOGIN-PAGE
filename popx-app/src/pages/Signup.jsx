import InputField from "../components/InputField";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    localStorage.setItem("user", JSON.stringify(formData));
    navigate("/profile");
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">
        Create your account
      </h2>

      <input name="name" placeholder="Full Name" onChange={handleChange} className="w-full p-2 border mb-2 rounded" />
      <input name="phone" placeholder="Phone Number" onChange={handleChange} className="w-full p-2 border mb-2 rounded" />
      <input name="email" placeholder="Email" onChange={handleChange} className="w-full p-2 border mb-2 rounded" />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full p-2 border mb-2 rounded" />
      <input name="company" placeholder="Company Name" onChange={handleChange} className="w-full p-2 border mb-2 rounded" />

      <div className="my-3">
        <p>Are you an Agency?</p>
        <label>
          <input type="radio" name="agency" value="Yes" onChange={handleChange} /> Yes
        </label>
        <label className="ml-3">
          <input type="radio" name="agency" value="No" onChange={handleChange} /> No
        </label>
      </div>

      <Button text="Create Account" onClick={handleSubmit} />
    </div>
  );
}