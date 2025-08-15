import type { Route } from "./+types/home";
import LoginForm from "~/login/login";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "Login Page" },
    { name: "description", content: "Please log in to continue." },
  ];
}

export default function Login() {
    return <LoginForm />;
}