import { redirect } from "next/navigation";

import { verifyAdminSession } from "@/lib/admin-auth";
import AdminSidebar from "@/components/admin/layout/AdminSidebar";
import AdminHeader from "@/components/admin/layout/AdminHeader";

export default async function AdminLayout({ children }) {

    const isAuthenticated = await verifyAdminSession();

    if (!isAuthenticated) {
        redirect("/admin-login");
    }

    return (
        <div className="min-h-screen overflow-x-clip bg-background text-foreground">
            <AdminSidebar />

            <div className="min-h-screen min-w-0 md:pl-20 lg:pl-64">
                <AdminHeader />

                <main className="mx-auto min-w-0 w-full p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
