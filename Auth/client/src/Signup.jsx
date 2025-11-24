import { useState } from "react";
import { Link } from "react-router-dom";
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


function  Signup()  {
  const [name, setName] = useState()
  const [email, setEmail] = useState()
  const [password, setPassword] = useState()
  const navigate = useNavigate()
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");


const handleSubmit = (e) => {
  e.preventDefault();

  axios
    .post("http://localhost:3001/register", { name, email, password })
    .then((res) => {
      if (res.data.success) {
        toast.success("User successfully registered!");

        setTimeout(() => navigate("/login"), 2500);
      } else {
        toast.error(res.data.message);
      }
    })
    .catch((err) => {
      toast.error("Registration failed");
    });
};

  return (
    <div className="flex items-center justify-center min-h-screen bg-purple-400">
      <div className="w-full max-w-sm bg-white rounded-lg shadow p-6">
        <h2 className="text-4xl font-semibold text-center mb-6">Sign Up</h2>
        {message && <p className="text-blue-600 text-center mt-2">{message}</p>}
        {error && <p className="text-red-600 text-center mt-2">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-1 font-medium">Full Name</label>
            <input
              type="text"
              placeholder="Enter full name"
              className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) =>setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter email"
              className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) =>setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) =>setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Signup
          </button >
           <p className="mt-4 text-center"> Already have an account?{" "}<Link to="/login" className="text-blue-600 underline">Login</Link></p> 
        </form>
      </div>
    </div>
  );
};

export default Signup;
