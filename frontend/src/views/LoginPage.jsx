import { useEffect, useState } from "react";
import BaseInput from "../components/base/BaseInput";
import { useNavigate } from "react-router-dom";
function App() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (token) {
      navigate("/dashboard");
      return;
    }
  }, [navigate]);
  const login = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Login failed");
        return;
      }
      localStorage.setItem("access_token", data.access_token);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={login}
        className="
          w-full max-w-sm
          rounded-xl
          bg-white
          p-6
          shadow-lg
        "
      >
        <h1 className="mb-6 text-center text-2xl font-semibold text-gray-800">
          Login
        </h1>

        <div className="space-y-4">
          <BaseInput
            id="email"
            label="Email"
            placeholder="example@email.com"
            onChange={(e) => setEmail(e.target.value)}
          />

          <BaseInput
            id="password"
            label="Password"
            placeholder="********"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="
            mt-6
            w-full
            rounded-md
            bg-blue-600
            py-2
            text-sm font-semibold text-white

            hover:bg-blue-700
            active:bg-blue-800
            transition-colors

            focus:outline-none
            focus:ring-2 focus:ring-blue-500/50
          "
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default App;
