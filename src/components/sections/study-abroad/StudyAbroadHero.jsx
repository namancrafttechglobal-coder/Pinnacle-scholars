import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StudyAbroadHero() {
    return (
        <section className="bg-brand-ivory py-20 md:py-28">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-gold/15 px-4 py-2 text-sm font-medium text-brand-navy">
                        <Globe2 size={17} />
                        Global Education
                    </div>

                    <h1 className="font-heading text-4xl font-semibold leading-tight text-brand-navy md:text-6xl">
                        Explore Educational Opportunities Beyond Borders.
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                        Discover international education opportunities and explore
                        pathways for your academic journey.
                    </p>

                    <div className="mt-8">
                        <Button asChild>
                            <Link href="/contact">
                                Enquire About Guidance
                                <ArrowRight size={17} />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}