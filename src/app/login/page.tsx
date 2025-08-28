
"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState } from "react";

type LoginFormInput = {
  email: string;
  password: string;
};

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInput>();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit: SubmitHandler<LoginFormInput> = async (data) => {
    setIsLoading(true);

    try {
      // Call dummyjson login API
      const res = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Login failed");
      }

      const result = await res.json();
      console.log("Access token:", result.token);

      
      localStorage.setItem("access_token", result.token);

      alert("Login Successful ✅");
      
      window.location.href = "/";

    } catch (error) {
      console.error("Login error:", error);
      alert(`Login failed: ${error instanceof Error ? error.message : "Invalid credentials"}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
  <div className="min-h-screen flex flex-col md:flex-row">
      
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center bg-blue-100">
        <h1 className="text-5xl text-black font-bold mb-14">Welcome to Our Platform</h1>
        <p className="text-lg text-black text-center max-w-md">Join us today and unlock access to exclusive content, 
          courses, and tools designed to help you learn and grow.<br/><br/>
        Does not have an account?<Link href="/signup" className="underline ml-1.5">Signup here</Link></p>
      </div>
      
      <div className="w-full md:w-1/2 flex place-content-center bg-blue-200 pt-30 pb-32">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="border rounded-3xl p-7 bg-blue-100 pl-14 pr-14 pt-14 pb-16 shadow-md hover:shadow-xl transition-shadow shadow-blue-200"
        >
          <h2 className="text-4xl text-center font-bold">Login</h2>
          <br /><br />

          <label htmlFor="email">Email:</label>
          <br />
          {errors.email && <p className="text-red-600">{errors.email.message}</p>}
          <input
            {...register("email", { required: "Email is required" })}
            className="w-3xs h-9 mt-1.5 px-2 border rounded"
            placeholder="Try: kminchelle"
          />
          <br /><br />

          <label>Password:</label>
          <br />
          {errors.password && <p className="text-red-600">{errors.password.message}</p>}
          <input
            {...register("password", { required: "Password is required" })}
            className="w-3xs h-9 mt-1.5 px-2 border rounded"
            placeholder="Try: 0lelplR"
            type="password"
          />
          <br /><br />

          <Button
            className="w-3xs h-10"
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Login"}
          </Button>
          <br /><br />

          <p className="text-center">
            New user?
            <Link href="/signup" className="ml-3">Signup</Link>
          </p>
        </form>
      </div>
  </div>
  );
}




