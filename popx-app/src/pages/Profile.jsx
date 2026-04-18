import { useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("user"));
    setUser(data);
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="text-center">
      <img
        src="https://i.pravatar.cc/100"
        className="rounded-full mx-auto mb-3"
      />

      <h2 className="font-semibold text-lg">{user.name}</h2>
      <p className="text-gray-500 text-sm">{user.email}</p>

      <p className="text-xs mt-3 text-gray-400">
        Company: {user.company}
      </p>

      <p className="text-xs text-gray-400">
        Agency: {user.agency}
      </p>
    </div>
  );
}