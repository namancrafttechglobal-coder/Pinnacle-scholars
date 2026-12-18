import ContactPageHero from "@/components/sections/contact/ContactPageHero";
import ContactDetails from "@/components/sections/contact/ContactDetails";
import ContactMap from "@/components/sections/contact/ContactMap";

// export const metadata = {
//     title: `Contact Us | ${process.env.NEXT_PUBLIC_SITE_NAME}`,
//     description: `Get in touch with ${process.env.NEXT_PUBLIC_SITE_NAME} for programme information and educational guidance.`,
// };

export default function ContactPage() {
    return (
        <>
            <ContactPageHero />
            <ContactDetails />
            <ContactMap />
        </>
    );
}