import { getAdminData } from "@/lib/admin-data";
import { ToyBrick } from "lucide-react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const cookieStore = await cookies();
  const authToken = cookieStore.get("better-auth.session_data");
  if (!authToken) {
    redirect("/dashboard/login");
  }

  console.log(authToken);
  const token = authToken?.value;
  const repsonse = await getAdminData(token);
  if (repsonse.role != "admin") {
    redirect("/dashboard/login");
  }

  return <div>{repsonse.name}</div>;
}
