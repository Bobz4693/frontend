import { authClient } from "@/lib/auth-client";
import { createAuthClient } from "better-auth/react";
import React from "react";

export default function LoginPageClient() {
  return (
    <div>
      <button className="bg-green-500 rounded-4xl p-5">Git Hub Login</button>
    </div>
  );
}
