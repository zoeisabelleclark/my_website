
import React from "react";
import { Link } from "gatsby";
import { Container } from "./Container";

const navigation = [
    { label: "Work with me", href: "/work-with-me/" },
    { label: "Research", href: "/research/" },
    { label: "Writing", href: "/writing/" },
    { label: "Projects", href: "/projects/" },
    { label: "About", href: "/about/" },
];

export function SiteFrame({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-bg text-text antialiased">
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 opacity-[0.03] mix-blend-overlay"
                style={{
                    backgroundImage:
                        "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.7) 0.5px, transparent 0.5px)",
                    backgroundSize: "8px 8px",
                }}
            />

            <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur">
                <Container className="flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:justify-between">
                    <Link
                        to="/"
                        className="font-display text-sm tracking-label text-text"
                    >
                        ZOE ISABELLE CLARK
                    </Link>

                    <nav
                        aria-label="Main navigation"
                        className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-muted"
                    >
                        {navigation.map(({ label, href }) => (
                            <Link
                                key={href}
                                to={href}
                                partiallyActive
                                activeClassName="text-accent-green"
                                className="transition-colors hover:text-text"
                            >
                                {label}
                            </Link>
                        ))}
                    </nav>
                </Container>
            </header>

            <main className="flex-1">{children}</main>

            <footer className="border-t border-border">
                <Container className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
                    <div>
                        <p className="font-display text-sm">
                            Zoe Isabelle Clark
                        </p>
                        <p className="mt-1 text-xs text-text-muted">
                            Independent researcher, writer and developer.
                        </p>
                    </div>

                    <nav
                        aria-label="Footer navigation"
                        className="flex flex-wrap gap-4 text-sm text-text-secondary"
                    >
                        <Link to="/experience/">Experience</Link>
                        <Link to="/contact/">Contact</Link>
                        <a href="https://substack.com/@zoeisabelleclark">
                            Substack
                        </a>
                        <a href="https://github.com/zoeisabelleclark">
                            GitHub
                        </a>
                    </nav>
                </Container>
            </footer>
        </div>
    );
}
