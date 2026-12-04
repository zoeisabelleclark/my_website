
import React from "react";
import { ResearchArticle } from "../../components/ui/ResearchArticle";
import { Heading } from "../../components/ui/Heading";
import { Stack } from "../../components/ui/Stack";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { TextLink } from "../../components/ui/TextLink";
import { research } from "../../data/research";

const article = research.find(
    (item) => item.id === "cosmopsychism"
);

export default function CosmopsychismPage() {
    return (
        <ResearchArticle article={article} showPdf={false}>
            <Stack space="xl">

                {/* Abstract */}
                <div>
                    <Heading as="h2" size="md">
                        Abstract
                    </Heading>

                    <p className="mt-4 leading-relaxed">
                        Cosmopsychism, a form of panpsychism, faces
                        a notorious problem: the decombination problem.
                        Most discussion of cosmopsychism and the
                        decombination problem, to date, makes two
                        assumptions about the nature of cosmopsychism:
                        that human consciousnesses are ‘parts’ of the
                        universal consciousness and that our experiences
                        are parts of the experiences of the universal
                        consciousness. Using a Spinozist mode/substance
                        relation I suggest that the cosmopsychist does
                        not need to commit to either of these assumptions.
                        By refuting the assumptions made about
                        cosmopsychism, the mode/substance cosmopsychist
                        can avoid the decombination problem.
                    </p>
                </div>

                {/* Research provenance */}
                <p className="text-xs italic text-text-muted">
                    Originally completed as part of academic
                    research at the University of Edinburgh in 2022.
                </p>

            </Stack >
        </ResearchArticle >
    );
}

export const Head = () => (
    <>
        <title>
            Cosmopsychism and the Decombination Problem |
            Zoe Isabelle Clark
        </title>

        <meta
            name="description"
            content="Research into cosmopsychism, metaphysical grounding and consciousness, proposing a Spinozist response to the decombination problem."
        />
    </>
);
