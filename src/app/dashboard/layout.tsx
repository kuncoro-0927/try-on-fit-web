import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logout } from "../(auth)/actions";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <>
      <header className="topbar">
        <strong>TryOnFit</strong>
        <span>{user.email}</span>
        <form action={logout}>
          <button>Keluar</button>
        </form>
      </header>
      {children}
    </>
  );
}
