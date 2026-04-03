import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Image from "next/image";
import { redirect } from "next/navigation";

export default async function SocialDashboard() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    redirect("/login");
  }
  console.log("session", session);
  return (
    <main>
      <h1>Welcome, {session?.user?.name}</h1>
      <Image
        src={session.user?.image || "/default-avatar.png"} // fallback if no image
        alt={session.user?.name || "User Avatar"}
        width={50}
        height={50}
        className="rounded-full"
      />{" "}
    </main>
  );
}
