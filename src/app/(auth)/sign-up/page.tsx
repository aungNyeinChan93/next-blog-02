"use client";

import { authClient } from "@/lib/auth-client";
import { RegisterSchema, RegisterType } from "@/lib/zod-schema/auth-zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const SignUpPage = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { isLoading, errors },
  } = useForm<RegisterType>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const registerSubmit = async (formdata: RegisterType) => {
    try {
      await authClient.signUp.email({
        ...formdata,
        callbackURL: "/",
        fetchOptions: {
          onSuccess: () => {
            toast.success("Register Success!", { duration: 3000 });
            return router.push("/sign-in");
          },
        },
      });
    } catch (error) {
      toast.error("Register Fail", { duration: 3000 });
    }
  };
  return (
    <React.Fragment>
      <main className="w-full min-h-screen flex justify-center item-center py-10">
        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow">
          <h1 className="mb-4 text-2xl font-bold text-center">Register Form</h1>

          <form className="space-y-4" onSubmit={handleSubmit(registerSubmit)}>
            {errors?.name && (
              <p className="text-red-600 p-1">{errors?.name.message}</p>
            )}
            <input
              type="text"
              placeholder="Name"
              className="w-full rounded-lg border p-2"
              {...register("name")}
            />
            {errors?.email && (
              <p className="text-red-600 p-1">{errors?.email.message}</p>
            )}
            <input
              type="email"
              placeholder="Email"
              className="w-full rounded-lg border p-2"
              {...register("email")}
            />
            {errors?.password && (
              <p className="text-red-600 p-1">{errors?.password.message}</p>
            )}
            <input
              type="password"
              placeholder="Password"
              className="w-full rounded-lg border p-2"
              {...register("password")}
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 p-2 text-white hover:bg-blue-700"
              disabled={isLoading}
            >
              Sign Up
            </button>
          </form>

          <div className="my-4 text-center text-gray-500">OR</div>

          {/* Social logins */}
          <button
            //   onClick={() => signIn("github", { callbackUrl: "/" })}
            className="mb-2 w-full rounded-lg bg-gray-800 p-2 text-white hover:bg-gray-900"
          >
            Continue with GitHub
          </button>
          <button
            //   onClick={() => signIn("google", { callbackUrl: "/" })}
            className="w-full rounded-lg bg-red-500 p-2 text-white hover:bg-red-600"
          >
            Continue with Google
          </button>
        </div>
      </main>
    </React.Fragment>
  );
};

export default SignUpPage;
