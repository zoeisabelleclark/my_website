
import React, { useState } from "react";
import { SiteFrame } from "../../components/ui/SiteFrame";
import { Section } from "../../components/ui/Section";
import { Stack } from "../../components/ui/Stack";
import { Grid } from "../../components/ui/Grid";
import { Badge } from "../../components/ui/Badge";
import { Heading } from "../../components/ui/Heading";
import { PortfolioCard } from "../../components/ui/PortfolioCard";
import { ContactCTA } from "../../components/ui/ContactCTA";
import { research } from "../../data/research";

const categories = [
    "All",
    ...new Set(research.map((item) => item.category)),
];

export default function ResearchPage() {
    const [category, setCategory] = useState("All");

    const filteredResearch =
        category === "All"
            ? research
            : research.filter((item) => item.category === category);

    return (
        <SiteFrame>
            <Section>
                <Stack space="lg" className="max-w-3xl">
                    <Badge variant="accent">Research</Badge>

                    <Heading as="h1" size="xl" offset>
                        Questions worth investigating.
                    </Heading>

                    <p className="text-lg text-text-secondary">
                        Selected research across technology, philosophy
                        and society, bringing together perspectives
                        from different disciplines.
                    </p>

                    <p className="text-text-secondary">
                        A growing collection of academic work, commissioned
                        research, independent investigations and selected
                        research extracts.
                    </p>
                </Stack>
            </Section>

            <Section divider>
                <Stack space="lg">
                    <div
                        className="flex flex-wrap gap-2"
                        role="group"
                        aria-label="Filter research by category"
                    >
                        {categories.map((item) => (
                            <button
                                key={item}
                                onClick={() => setCategory(item)}
                                aria-pressed={category === item}
                                className={`border px-4 py-2 text-sm transition-colors ${category === item
                                        ? "border-accent-green text-accent-green"
                                        : "border-border text-text-secondary hover:text-text"
                                    }`}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    <p
                        className="text-xs text-text-muted"
                        aria-live="polite"
                    >
                        Showing {filteredResearch.length} research entries
                    </p>

                    <Grid cols="three" gap="lg">
                        {filteredResearch.map((item) => (
                            <PortfolioCard key={item.id} item={item} />
                        ))}
                    </Grid>
                </Stack>
            </Section>

            <ContactCTA
                title="Have a research question of your own?"
                description="I undertake bespoke research commissions, evidence reviews and technology briefings."
            />
        </SiteFrame>
    );
}

export const Head = () => (
    <>
        <title>Research | Zoe Isabelle Clark</title>
        <meta
            name="description"
            content="Selected research in emerging technology, artificial intelligence, philosophy and society."
        />
    </>
);
