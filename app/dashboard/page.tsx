import { redirect } from "next/navigation";

export default function DashboardPage() {
  const isLoggedIn = true; // Change this to false to test redirection

  if (!isLoggedIn) {
    redirect("/login");
  }

  return (
    <main>
      <h1>Dashboard</h1>
      <p>Welcome to your dashboard!</p>
    </main>
  );
}