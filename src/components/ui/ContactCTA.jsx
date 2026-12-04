
import React from "react";
import { Section } from "./Section";
import { Stack } from "./Stack";
import { Badge } from "./Badge";
import { Heading } from "./Heading";
import { Button } from "./Button";

export function ContactCTA({
    title = "Have an interesting problem?",
    description = "I'm open to research commissions, writing projects, technical collaborations and unusual ideas.",
}) {
    return (
        <Section divider>
            <Stack space="lg" className="max-w-2xl">
                <Badge variant="accent">Let's collaborate</Badge>

                <Heading as="h2" size="lg" offset>
                    {title}
                </Heading>

                <p className="text-lg text-text-secondary">
                    {description}
                </p>

                <div className="flex flex-wrap gap-3">
                    <Button href="/contact/">
                        Get in touch
                    </Button>

                    <Button href="/work-with-me/" variant="secondary">
                        Explore my services
                    </Button>
                </div>
            </Stack>
        </Section>
    );
}
