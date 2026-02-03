"use client";

import { useRouter } from "next/navigation";

export default function ForgotPasswordpage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded w-80 shadow text-center">
        <h2 className="text-xl font-bold mb-3">Forgot Password?</h2>

        <p className="text-sm text-gray-600 mb-4">
          Your email or password is incorrect.
        </p>

        <button
          onClick={() => router.push("/Login")}
          className="text-blue-600 underline cursor-pointer"
        >
          Go back to Login
        </button>
      </div>
    </div>
  );
}
