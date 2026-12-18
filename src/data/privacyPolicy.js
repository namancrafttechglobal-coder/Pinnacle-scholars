import {
    FileText,
    Users,
    Layers3,
    Cookie,
    Share2,
    ShieldCheck,
    Globe,
    UserCheck,
    Baby,
    RefreshCw,
} from "lucide-react";

export const privacyPolicySections = [
    {
        id: "introduction",
        title: "Introduction",
        icon: FileText,
        description:
            "We respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains how information is collected, used and managed when you visit our website.",
    },
    {
        id: "information-we-collect",
        title: "Information We Collect",
        icon: Users,
        description:
            "The types of information that may be collected through our website include:",
        points: [
            "Personal information you voluntarily provide, such as your name, email address and phone number.",
            "Information submitted through enquiry or contact forms, if available.",
            "Technical information such as browser type, device information and website usage data.",
        ],
    },
    {
        id: "how-we-use-information",
        title: "How We Use Your Information",
        icon: Layers3,
        description:
            "Information may be used for purposes such as:",
        points: [
            "Responding to enquiries and providing requested information.",
            "Improving website functionality and user experience.",
            "Sharing relevant updates or announcements where applicable and permitted.",
        ],
    },
    {
        id: "cookies",
        title: "Cookies and Tracking Technologies",
        icon: Cookie,
        description:
            "Our website may use cookies and similar technologies to understand website usage and improve browsing experience. Cookie usage and available controls should be described according to the technologies actually implemented.",
    },
    {
        id: "information-sharing",
        title: "Information Sharing",
        icon: Share2,
        description:
            "Information-sharing practices, including any service providers or third parties that may process information, should be explained here.",
    },
    {
        id: "data-security",
        title: "Data Security",
        icon: ShieldCheck,
        description:
            "This section explains the reasonable safeguards used to protect information and the limitations of online data transmission and storage.",
    },
    {
        id: "third-party-services",
        title: "Third-Party Services",
        icon: Globe,
        description:
            "This section identifies any third-party services integrated into the website and explains their relevant privacy practices.",
    },
    {
        id: "privacy-rights",
        title: "Your Privacy Rights",
        icon: UserCheck,
        description:
            "This section explains how visitors can request access, correction or deletion of their personal information, where applicable.",
    },
    {
        id: "childrens-privacy",
        title: "Children's Privacy",
        icon: Baby,
        description:
            "This section explains how information relating to children is handled and the safeguards applicable to younger website visitors.",
    },
    {
        id: "policy-changes",
        title: "Changes to This Policy",
        icon: RefreshCw,
        description:
            "We may update this Privacy Policy from time to time. Any changes and their effective dates should be communicated on this page.",
    },
];
