
import React from "react";
import { SiteFrame } from "./SiteFrame";
import { Section } from "./Section";
import { Stack } from "./Stack";
import { Badge } from "./Badge";
import { Heading } from "./Heading";
import { Button } from "./Button";
import { TextLink } from "./TextLink";
import { ContactCTA } from "./ContactCTA";

export function ResearchArticle({ article, children, showPdf = true, }) {
    return (
        <SiteFrame>
            <Section narrow>
                <Stack space="lg">
                    <TextLink href="/research/">
                        Back to research
                    </TextLink>

                    <div className="flex flex-wrap gap-3">
                        <Badge variant="accent">
                            {article.category}
                        </Badge>
                        <Badge variant="muted">
                            {article.type}
                        </Badge>
                    </div>

                    <Heading as="h1" size="xl" offset>
                        {article.title}
                    </Heading>

                    {article.subtitle && (
                        <p className="font-display text-lg leading-relaxed text-text-secondary">
                            {article.subtitle}
                        </p>
                    )}

                    <p className="text-lg text-text-secondary">
                        {article.description}
                    </p>

                    <p className="text-xs text-text-muted">
                        Zoe Isabelle Clark
                        {article.date && ` / ${article.date}`}
                    </p>

                    {article.pdf && (
                        <div className="flex flex-wrap gap-3">
                            <Button
                                href={article.pdf}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Read PDF
                            </Button>

                            <Button
                                href={article.pdf}
                                variant="secondary"
                                download
                            >
                                Download PDF
                            </Button>
                        </div>
                    )}
                </Stack>
            </Section>

            <Section narrow divider>
                <Stack
                    as="article"
                    space="xl"
                    className="leading-relaxed text-text-secondary"
                >
                    {children}
                </Stack>
            </Section>

            <ContactCTA
                title="Interested in commissioning similar research?"
                description="Get in touch to discuss bespoke research and analytical projects."
            />
        </SiteFrame>
    );
}
