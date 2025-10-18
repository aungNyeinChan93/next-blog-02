"use client";

import { useRouter } from "next/navigation";
import React, { useActionState } from "react";
import { signInAction } from "./action";
import toast from "react-hot-toast";

const SignInPage = () => {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    signInAction,
    undefined
  );

  if (state?.success) {
    toast.success("login success");
    return router.push("/");
  }

  return (
    <React.Fragment>
      <main className="w-full min-h-screen flex justify-center items-center">
        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow">
          <h1 className="mb-4 text-2xl font-bold text-center">Login Form</h1>

          <form className="space-y-4" action={formAction}>
            {!state?.success && (
              <p className="text-red-600 p-2">{state?.errors?.email}</p>
            )}
            <input
              type="email"
              placeholder="Email"
              className="w-full rounded-lg border p-2"
              name="email"
            />
            {!state?.success && (
              <p className="text-red-600 p-2">{state?.errors?.email}</p>
            )}
            <input
              type="password"
              placeholder="Password"
              className="w-full rounded-lg border p-2"
              name="password"
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 p-2 text-white hover:bg-blue-700"
              disabled={isPending}
            >
              {isPending ? "Loading .." : "Sign In "}
            </button>
          </form>
        </div>
      </main>
    </React.Fragment>
  );
};

export default SignInPage;
