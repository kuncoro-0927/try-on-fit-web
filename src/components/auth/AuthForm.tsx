"use client";
import Link from "next/link";
import { useActionState } from "react";
import type { FormState } from "@/app/(auth)/actions";
import Image from "next/image";
type Props = {
  mode: "login" | "register";
  action: (state: FormState, formData: FormData) => Promise<FormState>;
};

export default function AuthForm({ mode, action }: Props) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const isLogin = mode === "login";

  return (
    <>
      <div className="bg-abu-abu/60 min-h-screen pb-10">
        <nav className="px-16 py-6 text-sm">
          <ul className="flex items-center justify-between">
            <li className=" text-[#6c6c6c] hover:text-merah duration-200 cursor-pointer">
              <Link href="/" className="flex items-center gap-2">
                <i className="bi bi-arrow-left-short text-xl"></i>{" "}
                <span className="">Back to Home</span>
              </Link>
            </li>
            <li className="font-syne text-2xl font-medium text-merah">
              Orviga
            </li>
          </ul>
        </nav>

        <div className="px-16 flex flex-row-reverse items-stretch h-full gap-6">
          <div className="w-1/2 flex flex-col gap-6">
            <div className="p-8 flex flex-col justify-between bg-putih h-[370px]">
              <div>
                <p className=" text-merah text-center uppercase">
                  Lorem ipsum dolor sit amet.
                </p>
                <p className="uppercase text-3xl font-medium text-merah text-center mx-auto mt-4 max-w-[80%] w-full">
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                </p>
              </div>
              <div className="mx-auto text-merah">
                <span>Lorem ipsum dolor sit.</span>
              </div>
            </div>

            <div className="relative overflow-hidden w-full h-[280px]">
              <Image
                src="/assets/images/hero.jpg"
                alt="Login"
                sizes="100vw"
                fill
                className="object-cover object-top"
              />
            </div>
          </div>
          <div className="relative w-1/2 h-[674px]">
            <Image
              src="/assets/images/login.jpg"
              alt="Login"
              sizes="100vw"
              fill
              className="object-cover object-center"
            />
            {/* Overlay gelap: pekat di bawah, transparan di atas */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/20 to-transparent" />

            <div className="absolute inset-0 m-auto h-fit w-[calc(100%-3rem)]  max-w-[400px]">
              <h1 className=" text-putih font-semibold mb-2 text-3xl">
                {isLogin ? "Login" : "Register"}
              </h1>
              <form
                action={formAction}
                className="auth-form text-sm p-8 border-y border-white rounded-2xl   bg-white/15 backdrop-blur-lg"
              >
                <p className="text-center w-full font-normal text-putih">
                  Hello again! <br /> Welcome back You've been missed.
                </p>
                <div className="flex flex-col items-start mt-6">
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="Email"
                    className="px-4 py-2 text-merah bg-putih focus:outline-none placeholder:text-hitam/60 w-full"
                    autoComplete="email"
                  />
                </div>

                <div className="flex flex-col items-start mt-3">
                  <input
                    name="password"
                    type="password"
                    required
                    minLength={8}
                    placeholder="Password"
                    className="px-4 py-2 text-merah bg-putih focus:outline-none placeholder:text-hitam/60 w-full"
                    autoComplete={isLogin ? "current-password" : "new-password"}
                  />
                </div>

                {!isLogin && (
                  <div className="flex flex-col items-start mt-3">
                    <input
                      name="confirm"
                      type="password"
                      required
                      minLength={8}
                      autoComplete="new-password"
                      placeholder="Confirm Password"
                      className="px-4 py-2 text-merah bg-putih focus:outline-none placeholder:text-hitam/60 w-full"
                    />
                  </div>
                )}

                {state?.error && (
                  <p role="alert" className="form-error">
                    {state.error}
                  </p>
                )}
                {state?.message && (
                  <p role="status" className="form-ok">
                    {state.message}
                  </p>
                )}

                <button
                  className="mt-6 px-4 py-2 w-full text-center bg-merah text-putih"
                  disabled={pending}
                >
                  {pending ? "Memproses..." : isLogin ? "Login" : "Register"}
                </button>

                <p className="w-full text-center my-3 text-putih">
                  or continue with
                </p>

                <div className="w-full flex items-center justify-center gap-3">
                  <div className="bg-putih h-7 w-7 flex items-center justify-center rounded-full">
                    <Image
                      src="/assets/images/google.svg"
                      alt="google"
                      width={16}
                      height={16}
                    />
                  </div>

                  <div className="bg-putih h-7 w-7 flex items-center justify-center rounded-full">
                    <i className="bi bi-apple text-base leading-none"></i>
                  </div>

                  <div className="bg-putih h-7 w-7 flex items-center justify-center rounded-full">
                    <i className="bi bi-twitter-x text-sm leading-none"></i>
                  </div>
                </div>
                <p className="mt-3 w-full text-center text-sm">
                  <span className="text-putih">
                    {isLogin ? "Belum punya akun? " : "Sudah punya akun? "}
                  </span>

                  <Link href={isLogin ? "/register" : "/login"}>
                    <span className="text-merah hover:brightness-135 duration-200">
                      {isLogin ? "Register" : "Login"}
                    </span>
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
