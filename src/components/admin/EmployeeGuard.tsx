import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function EmployeeGuard({ children }: { children: React.ReactNode }) {
    const session = await getServerSession(authOptions);

    if (!session || !session.user.isAdminOwner) {
        redirect("/admin/dashboard");
    }

    return <>{children}</>;
}
