import React from "react";
import { SiteFrame } from "../components/ui/SiteFrame";
import { Section } from "../components/ui/Section";
import { Stack } from "../components/ui/Stack";
import { Heading } from "../components/ui/Heading";
import { Badge } from "../components/ui/Badge";
import { TextLink } from "../components/ui/TextLink";
import { Button } from "../components/ui/Button";

export default function ContactPage() {
    const links = [
        {
            label: "Substack",
            href: "https://substack.com/@zoeisabelleclark?utm_campaign=profile&utm_medium=profile-page",
            description: "Generally long form writing about language, politics, philosophy, tech, and more.",
        },
        {
            label: "GitHub",
            href: "https://github.com/zoeisabelleclark",
            description: "Code, experiments, and front-end work.",
        },
        {
            label: "LinkedIn",
            href: "https://www.linkedin.com/in/zoeclark014/",
            description: "More professional content - generally reposts from things shared elsewhere!",
        },
    ];

    return (
        <SiteFrame>
            <Section narrow>
                <Stack space="lg">
                    <Badge variant="accent">Contact</Badge>

                    <Heading as="h1" size="xl" offset>
                        Let's work together.
                    </Heading>

                    <p className="max-w-xl text-lg text-text-secondary">
                        I'm available for independent research commissions,
                        commissioned writing, technical projects and
                        interdisciplinary collaborations.
                    </p>

                    <p className="max-w-xl text-text-secondary">
                        If you have a project in mind, I'd love to hear
                        about your organisation, the problem you're
                        exploring and what you're hoping to achieve.
                    </p>

                    <div className="flex flex-col items-start gap-4">
                        <Button href="mailto:contact@zoeisabelleclark.com">
                            contact@zoeisabelleclark.com
                        </Button>

                        <TextLink href="https://www.linkedin.com/in/zoeclark014/">
                            Alternatively, connect on LinkedIn
                        </TextLink>
                    </div>
                </Stack>
            </Section>

            <Section narrow divider>
                <Stack space="0" className="border-b border-border">
                    {links.map((link, i) => (
                        <div key={link.label} className="border-t border-border py-5">
                            <div className="grid grid-cols-12 gap-4 items-start">

                                {/* index */}
                                <div className="col-span-1">
                                    <div className="text-[11px] uppercase tracking-label text-text-muted">
                                        {String(i + 1).padStart(2, "0")}
                                    </div>
                                </div>

                                {/* platform */}
                                <div className="col-span-4">
                                    <Heading as="h2" size="sm">
                                        {link.label}
                                    </Heading>
                                </div>

                                {/* description */}
                                <div className="col-span-5">
                                    <p className="text-sm text-text-secondary">
                                        {link.description}
                                    </p>
                                </div>

                                {/* link */}
                                <div className="col-span-2">
                                    <TextLink href={link.href} target="_blank"
                                        rel="noopener noreferrer">Open</TextLink>
                                </div>

                            </div>
                        </div>
                    ))}
                </Stack>
            </Section>
        </SiteFrame>
    );
}