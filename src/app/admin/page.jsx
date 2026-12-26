import DashboardWelcome from "@/components/admin/dashboard/DashboardWelcome";
import DashboardStats from "@/components/admin/dashboard/DashboardStats";
import DashboardQuickActions from "@/components/admin/dashboard/DashboardQuickActions";
import DashboardActivity from "@/components/admin/dashboard/DashboardActivity";

export default function AdminDashboardPage() {
    return (
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-7">
            <DashboardWelcome />

            <DashboardStats />

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                <DashboardQuickActions />
                <DashboardActivity />
            </div>
        </div>
    );
}
