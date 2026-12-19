
import {
    FileText,
    Users,
    Layers3,
    Baby,
    Share2,
    Cookie,
    ShieldCheck,
    Archive,
    UserCheck,
    Globe,
    RefreshCw,
} from "lucide-react";

const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "the institute";

export const privacyPolicySections = [
    {
        id: "introduction",
        title: "Introduction",
        icon: FileText,
        description: `At ${siteName}, we respect your privacy and are committed to protecting the personal information of students, parents, guardians and visitors to our website. This Privacy Policy explains how we collect, use, store and protect information when you visit our website or contact us regarding our educational programmes and services.`,
        additionalDescription:
            "By accessing our website, you acknowledge that you have read this Privacy Policy.",
    },
    {
        id: "information-we-collect",
        title: "Information We Collect",
        icon: Users,
        description:
            "We may collect the following types of information when you interact with our website or communicate with us:",
        groups: [
            {
                title: "Personal Information",
                points: [
                    "Name of the student, parent or guardian.",
                    "Phone number and email address.",
                    "Educational background and academic interests.",
                    "Information regarding the courses or programmes you are interested in.",
                    "Any information voluntarily shared through email, WhatsApp, telephone or other communication channels.",
                ],
            },
            {
                title: "Technical Information",
                points: [
                    "IP address and browser information.",
                    "Device type and operating system.",
                    "Website pages visited and general browsing activity.",
                    "Cookies and similar technologies, where applicable.",
                ],
            },
        ],
        additionalDescription:
            "We collect only the information reasonably required for the purposes described in this Privacy Policy.",
    },
    {
        id: "how-we-use-information",
        title: "How We Use Your Information",
        icon: Layers3,
        description: "The information collected may be used to:",
        points: [
            "Respond to enquiries regarding JEE, NEET, CUET, SAT, IELTS and other educational programmes.",
            "Provide information about our coaching services and study-abroad guidance.",
            "Communicate with students, parents and guardians regarding courses and consultations.",
            "Improve our website, content and user experience.",
            "Maintain website security and prevent misuse.",
            "Respond to requests, feedback or other communications.",
            "Fulfil applicable legal and administrative requirements.",
        ],
        additionalDescription:
            "We will not use your personal information for unrelated purposes without an appropriate lawful basis.",
    },
    {
        id: "student-and-minor-privacy",
        title: "Student and Minor Privacy",
        icon: Baby,
        description:
            `${siteName} recognises the importance of protecting the privacy of students, particularly individuals below the age of 18.`,
        additionalDescription:
            "Where applicable, we will seek consent from a parent or lawful guardian before collecting or processing a minor's personal information in circumstances where such consent is required by law.\n\nParents and guardians may contact us to ask questions about information relating to their child or to request appropriate corrections or deletion, subject to applicable legal and administrative requirements.",
    },
    {
        id: "information-sharing",
        title: "Sharing of Information",
        icon: Share2,
        description:
            "We do not sell or rent personal information to third parties.",
        additionalDescription:
            "Information may be shared only where reasonably necessary:",
        points: [
            "With trusted website hosting, maintenance or technical service providers.",
            "With communication service providers when responding to enquiries.",
            "Where required by applicable law, regulation, legal process or a lawful government request.",
            `To protect the rights, security and legitimate interests of ${siteName}, its students or website visitors.`,
        ],
        footer:
            "Any service providers handling personal information on our behalf are expected to use it only for the relevant services and to maintain appropriate confidentiality and security.",
    },
    {
        id: "cookies",
        title: "Cookies and Website Technologies",
        icon: Cookie,
        description:
            "Our website may use cookies or similar technologies to improve functionality, understand website usage and enhance the browsing experience.",
        additionalDescription: "Cookies may help us:",
        points: [
            "Remember basic website preferences.",
            "Understand how visitors interact with website pages.",
            "Improve website performance and usability.",
        ],
        footer:
            "You may be able to manage or disable cookies through your browser settings. Certain website features may not function properly if cookies are disabled.\n\nWhere required, we will provide appropriate information and consent options for cookies or similar technologies.",
    },
    {
        id: "data-security",
        title: "Data Security",
        icon: ShieldCheck,
        description:
            "We take reasonable technical and organisational measures to protect personal information against unauthorised access, disclosure, alteration, loss or misuse.",
        additionalDescription:
            "However, no method of internet transmission or electronic storage can be guaranteed to be completely secure. While we strive to protect your information, we cannot guarantee absolute security.",
    },
    {
        id: "data-retention",
        title: "Data Retention",
        icon: Archive,
        description:
            "We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, respond to enquiries, maintain relevant records, resolve disputes or comply with applicable legal requirements.",
        additionalDescription:
            "When information is no longer required, we will take reasonable steps to securely delete or dispose of it, subject to any legal obligations to retain such information.",
    },
    {
        id: "privacy-rights",
        title: "Your Privacy Rights",
        icon: UserCheck,
        description: "Subject to applicable law, you may contact us to:",
        points: [
            "Request information about the personal data we hold about you.",
            "Request correction or updating of inaccurate information.",
            "Request deletion of personal information where appropriate.",
            "Withdraw consent where processing is based on consent.",
            "Raise concerns or complaints regarding the handling of your personal information.",
        ],
        additionalDescription:
            "We may need to verify your identity before responding to certain requests.",
    },
    {
        id: "third-party-links",
        title: "Third-Party Links",
        icon: Globe,
        description:
            "Our website may contain links to third-party websites, educational platforms or external resources.",
        additionalDescription:
            `${siteName} is not responsible for the privacy practices, content or security of third-party websites. We encourage visitors to review the privacy policies of external websites before sharing personal information with them.`,
    },
    {
        id: "policy-changes",
        title: "Changes to This Privacy Policy",
        icon: RefreshCw,
        description:
            "We may update this Privacy Policy from time to time to reflect changes in our website, services, practices or applicable laws.",
        additionalDescription:
            "Any updated version will be published on this page with a revised “Last Updated” date. We encourage visitors to review this page periodically.",
    },
];
