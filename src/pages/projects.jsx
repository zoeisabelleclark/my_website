
import React from "react";
import { SiteFrame } from "../components/ui/SiteFrame";
import { Section } from "../components/ui/Section";
import { Stack } from "../components/ui/Stack";
import { Grid } from "../components/ui/Grid";
import { Heading } from "../components/ui/Heading";
import { Badge } from "../components/ui/Badge";
import { PortfolioCard } from "../components/ui/PortfolioCard";
import { ContactCTA } from "../components/ui/ContactCTA";
import { projects } from "../data/projects";

export default function ProjectsPage() {
    return (
        <SiteFrame>
            <Section>
                <Stack space="lg" className="max-w-3xl">
                    <Badge variant="accent">Projects</Badge>

                    <Heading as="h1" size="xl" offset>
                        Ideas made tangible.
                    </Heading>

                    <p className="text-lg text-text-secondary">
                        Independent experiments in technology, philosophy,
                        geography and culture. Things I've built to explore
                        questions that interest me.
                    </p>
                </Stack>
            </Section>

            <Section divider>
                <Grid cols="three" gap="lg">
                    {projects.map((project) => (
                        <PortfolioCard
                            key={project.id}
                            item={project}
                        />
                    ))}
                </Grid>
            </Section>

            <ContactCTA
                title="What could we build together?"
                description="I'm interested in collaborations that bring research, technology and creative ideas together."
            />
        </SiteFrame>
    );
}

export const Head = () => (
    <title>Projects | Zoe Isabelle Clark</title>
);
