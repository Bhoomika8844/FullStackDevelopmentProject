import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:8080/api/users/login",
        {
          email,
          password
        }
      );

      if (response.data) {

        alert("Login Successful");

        navigate("/candidate-dashboard");

      } else {

        alert("Invalid Email or Password");

      }

    } catch (error) {

      console.error(error);

      alert("Invalid Email or Password");

    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-white p-8 shadow-lg rounded-xl">

      <h2 className="text-3xl font-bold text-center mb-6">
        Login
      </h2>

      <form onSubmit={handleLogin}>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg"
        >
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;