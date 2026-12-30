import { headers } from "next/headers";
import { AdminDashboard } from "@/components/AdminDashboard";
import { getIdentity } from "../../../cursor/identity.js";

export const metadata = {
  title: { absolute: "Admin | Red River Home Pros" },
  description: "Admin tools for the Red River Home Pros matching network.",
  alternates: { canonical: "/admin" },
};

export default async function AdminPage() {
  const headerStore = await headers();
  const identity = await getIdentity(headerStore);
  return (
    <div className="site-shell py-10">
      <AdminDashboard
        signedIn={identity.verified}
        viewerLabel={identity.verified ? identity.name || identity.email || "Signed-in viewer" : ""}
        simulated={identity.verified ? Boolean(identity.simulated) : false}
      />
    </div>
  );
}
