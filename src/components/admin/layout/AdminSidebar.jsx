import AdminNavigation from "./AdminNavigation";

export default function AdminSidebar() {
    return (
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-20 flex-col border-r border-border bg-card md:flex lg:w-64">
            <AdminNavigation compact />
        </aside>
    );
}
