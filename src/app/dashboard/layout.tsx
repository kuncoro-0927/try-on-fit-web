import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logout } from "../(auth)/actions";
import NavbarDashboard from "@/components/dashboard/NavbarDashboard";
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
        <NavbarDashboard />
        {/* <span>{user.email}</span>
        <form action={logout}>
          <button>Keluar</button>
        </form> */}
      </header>
      {children}
    </>
  );
}
