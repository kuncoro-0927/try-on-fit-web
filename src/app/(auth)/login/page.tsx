import AuthForm from "@/components/auth/AuthForm";
import { login } from "../actions";

export default function LoginPage() {
  return <AuthForm mode="login" action={login} />;
}
