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
        <nav className="px-16 py-3">
          <ul className="flex items-center justify-between">
            <li>Back to Home</li>
            <li className="font-syne text-xl font-medium text-merah">Orviga</li>
          </ul>
        </nav>

        <div className="px-16 flex items-stretch h-full gap-6">
          <div className="w-1/2 flex flex-col gap-6">
            <div className="px-8 bg-putih h-[370px]">
              <span>Lorem ipsum dolor sit amet.</span>
            </div>

            <div className="relative overflow-hidden w-full h-[280px]">
              <Image
                src="/assets/images/about2.jpg"
                alt="Login"
                sizes="100vw"
                fill
                className="object-cover object-top"
              />
            </div>
          </div>
          <div className="relative w-1/2 h-[674px]">
            <Image
              src="/assets/images/hero2.jpg"
              alt="Login"
              sizes="100vw"
              fill
              className="object-cover object-top"
            />
          </div>
        </div>
        <form action={formAction} className="auth-form hidden">
          <h1>{isLogin ? "Masuk" : "Buat akun"}</h1>

          <label>
            Email
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete={isLogin ? "current-password" : "new-password"}
            />
          </label>
          {!isLogin && (
            <label>
              Konfirmasi password
              <input
                name="confirm"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
              />
            </label>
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

          <button disabled={pending}>
            {pending ? "Memproses..." : isLogin ? "Masuk" : "Daftar"}
          </button>

          <p>
            {isLogin ? "Belum punya akun? " : "Sudah punya akun? "}
            <Link href={isLogin ? "/register" : "/login"}>
              {isLogin ? "Daftar" : "Masuk"}
            </Link>
          </p>
        </form>
      </div>
    </>
  );
}
