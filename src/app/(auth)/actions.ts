"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type FormState = { error?: string; message?: string } | undefined;

export async function login(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get("email")),
    password: String(formData.get("password")),
  });
  if (error) return { error: "Email atau password salah." };
  redirect("/dashboard");
}

export async function register(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const password = String(formData.get("password"));
  if (password.length < 8) return { error: "Password minimal 8 karakter." };
  if (password !== String(formData.get("confirm")))
    return { error: "Konfirmasi password tidak sama." };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: String(formData.get("email")),
    password,
  });
  if (error) return { error: error.message };

  // Kalau "Confirm email" aktif, belum ada sesi sampai user klik link di email
  if (!data.session)
    return { message: "Cek email kamu untuk konfirmasi akun." };
  redirect("/dashboard");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
