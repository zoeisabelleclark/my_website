
import React from "react";
import { SiteFrame } from "../components/ui/SiteFrame";
import { Section } from "../components/ui/Section";
import { Stack } from "../components/ui/Stack";
import { Grid } from "../components/ui/Grid";
import { Badge } from "../components/ui/Badge";
import { Heading } from "../components/ui/Heading";
import { Button } from "../components/ui/Button";
import { PortfolioCard } from "../components/ui/PortfolioCard";
import { ContactCTA } from "../components/ui/ContactCTA";
import { writing } from "../data/writing";

export default function WritingPage() {
    return (
        <SiteFrame>
            <Section>
                <Stack space="lg" className="max-w-3xl">
                    <Badge variant="accent">Writing</Badge>

                    <Heading as="h1" size="xl" offset>
                        Thinking across disciplines.
                    </Heading>

                    <p className="text-lg text-text-secondary">
                        Essays and explorations of philosophy, language,
                        technology, culture and the world around us.
                    </p>

                    <p className="text-text-secondary">
                        I publish independent long-form writing on Substack
                        and undertake commissioned writing and research.
                    </p>

                    <Button href="https://substack.com/@zoeisabelleclark">
                        Subscribe on Substack
                    </Button>
                </Stack>
            </Section>

            <Section divider>
                <Stack space="lg">
                    <Heading as="h2" size="md">
                        Selected essays
                    </Heading>

                    <Grid cols="three">
                        {writing.map((article) => (
                            <PortfolioCard
                                key={article.id}
                                item={article}
                            />
                        ))}
                    </Grid>
                </Stack>
            </Section>

            <ContactCTA
                title="Looking for a writer or contributor?"
                description="I'm available for commissioned essays, technical explainers, research-led articles and editorial collaborations."
            />
        </SiteFrame>
    );
}

export const Head = () => (
    <title>Writing | Zoe Isabelle Clark</title>
);
