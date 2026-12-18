import FacultyMembersHeader from "./FacultyMembersHeader";
import FacultyMembersGrid from "./FacultyMembersGrid";

export default function FacultyMembersSection() {
    return (
        <section className="relative overflow-hidden bg-background px-5 py-20 sm:px-8 lg:py-24">
            {/* Background Decoration */}
            <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />
            <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-[#DCEBFA]/70 blur-3xl" />

            <div className="relative mx-auto max-w-7xl">
                <FacultyMembersHeader />

                <FacultyMembersGrid />
            </div>
        </section>
    );
}
