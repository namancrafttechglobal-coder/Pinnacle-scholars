"use client";

import { privacyPolicySections } from "@/data/privacyPolicy";
import PrivacyPolicySidebar from "./PrivacyPolicySidebar";
import PrivacyPolicyContent from "./PrivacyPolicyContent";

export default function PrivacyPolicySection() {
    return (
        <section className="bg-background py-10 sm:py-16 lg:py-20">
            <div className="container mx-auto px-4 sm:px-8">
                <div className="grid items-start gap-6 sm:gap-7 lg:grid-cols-[340px_minmax(0,1fr)] xl:gap-10">

                    {/* Left Sidebar */}
                    <PrivacyPolicySidebar
                        sections={privacyPolicySections}
                    />

                    {/* Right Content */}
                    <PrivacyPolicyContent
                        sections={privacyPolicySections}
                    />

                </div>
            </div>
        </section>
    );
}
