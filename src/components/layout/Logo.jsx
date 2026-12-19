'use client'

import Link from "next/link";
import Image from "next/image";

export default function Logo() {
    return (
        <Link
            href="/"
            aria-label="home"
            className="group inline-flex items-center gap-3 justify-center"
        >
            <Image
                src="/images/main.png"
                alt="Pinnacle Scholars Logo"
                width={100}
                height={100}
                className="h-12 sm:h-auto w-auto"
            />
        </Link>
    );
}
