"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

 const handleLogin = () => {
  console.log("Clicked", email, password);
  setError(""); // Clear previous errors

  const demoEmail = "admin@gmail.com";
  const demoPassword = "123456";

  if (email === demoEmail && password === demoPassword) {
    console.log("Login success");
    localStorage.setItem("loginEmail", email);
    router.push("/Dashboard");
  } else {
    console.log("Login failed");
    setError("❌ Email or Password is Wrong!");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white flex flex-col items-center justify-center p-6 rounded w-80 shadow">
        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-3 rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-4 rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <div className="w-full mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-center">
            {error}
          </div>
        )}

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Login
        </button>
       < div className="button flex flex-col "> 
    <a href="/Forgot-password">
        <button  className="my-4 text-blue-500 cursor-pointer">Forgetpassword</button>
        </a>
        <a href="/auth/login">
            <button className="text-sm font-bold cursor-pointer">Login with google</button>
        </a>
        </div>
        
      </div>
      
    </div>
  );
}
