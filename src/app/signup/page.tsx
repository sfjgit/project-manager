"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type SignUpFormInput = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<SignUpFormInput>();
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const watchPassword = watch("password");

  const onSubmit: SubmitHandler<SignUpFormInput> = async (data) => {
    setIsLoading(true);
    
    try {
      const res = await fetch("http://localhost:3000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name:data.name,
          email: data.email,
          password: data.password
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Signup failed");
      }
      
      const result = await res.json();
      console.log("Access token:", result.token);

      
      localStorage.setItem("access_token", result.token);
      localStorage.setItem("refresh_token", "dummy-refresh-token");

      
      setOpen(true);
      
      
      setTimeout(() => {
        window.location.href = "/login";
      }, 2000);
      
    } catch (error) {
      console.error("Signup error:", error);
      alert(`Signup failed: ${error instanceof Error ? error.message : "Please try again"}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
  <div className="min-h-screen flex flex-col md:flex-row">
      
      <div className="w-full md:w-1/2 bg-blue-200 flex flex-col justify-center items-center text-white p-10">
        <h1 className="text-5xl font-bold mb-16 text-black">Welcome to Our Platform</h1>
        <p className="text-lg text-center max-w-md text-black">
          Join us today and unlock access to exclusive content, courses, and tools 
          designed to help you learn and grow.  
          <br /><br />
          Already have an account?  
          <Link href="/login" className="underline ml-1.5">Login here</Link>
        </p>
      </div>
    

      <div className="w-full md:w-1/2 flex justify-center items-center bg-gray-100">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="border p-10 bg-blue-100 rounded-2xl shadow-blue-200 shadow-md hover:shadow-xl transition-shadow duration-300"
        >
          <h1 className="text-4xl font-bold text-center">Signup</h1>
          <br />
          <br />
          
          <label htmlFor="name">Full name:</label>
          <br />
          {errors.name && <p className="text-red-600">{errors.name.message}</p>}
          <input
            {...register("name", { required: "Name is required" })}
            placeholder="Enter your name"
            className="w-80 mb-3 p-2 border-black rounded"
          />
          <br />

          <label htmlFor="email">Email:</label>
          <br />
          {errors.email && <p className="text-red-600">{errors.email.message}</p>}
          <input
            {...register("email", { 
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address"
              }
            })}
            placeholder="Enter your email (try: eve.holt@reqres.in)"
            className="w-80 mb-3 p-2 border rounded"
          />
          <br />

          <label htmlFor="password">Password:</label>
          <br />
          {errors.password && (
            <p className="text-red-600">{errors.password.message}</p>
          )}
          <input
            {...register("password", { 
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters"
              }
            })}
            type="password"
            placeholder="Enter your password"
            className="w-80 mb-3 p-2 border rounded"
          />
          <br />

          <label htmlFor="confirmPassword">Confirm Password:</label>
          <br />
          {errors.confirmPassword && (
            <p className="text-red-600">{errors.confirmPassword.message}</p>
          )}
          <input
            {...register("confirmPassword", {
              required: "Confirm your password",
              validate: (value) => value === watchPassword || "Passwords do not match"
            })}
            type="password"
            placeholder="Confirm your password"
            className="w-80 mb-3 p-2 border rounded"
          />
          <br />

          <Button 
            type="submit" 
            className="w-80 mb-3" 
            disabled={isLoading}
          >
            {isLoading ? "Signing up..." : "Signup"}
          </Button>

          <p className="text-center">
            Already registered?
            <Link href="/login" className="ml-2">
              Login
            </Link>
          </p>
        </form>
      </div>


      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Signup Successful!</DialogTitle>
            <DialogDescription>
              Your account has been created successfully! Redirecting to login...
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 flex justify-end">
            <Button onClick={() => setOpen(false)} className="bg-green-500">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}