
import React from "react";
import { SiteFrame } from "../components/ui/SiteFrame";
import { Section } from "../components/ui/Section";
import { Stack } from "../components/ui/Stack";
import { Heading } from "../components/ui/Heading";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { TextLink } from "../components/ui/TextLink";
import { services } from "../data/services";

function ServiceSection({ service }) {
    return (
        <article
            id={service.id}
            className="scroll-mt-40 border-t border-border py-10 md:py-14"
        >
            {/* Service index */}
            <div className="mb-5 flex items-center gap-3 text-xs uppercase tracking-label">
                <span className="text-accent-green">
                    {service.number}
                </span>

                <span className="text-text-muted">/</span>

                <span className="text-text-muted">
                    {service.label}
                </span>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">

                {/* Main content */}
                <div className="lg:col-span-8">
                    <Stack space="lg">
                        <Heading as="h2" size="md">
                            {service.title}
                        </Heading>

                        <p className="max-w-2xl text-base leading-relaxed text-text-secondary">
                            {service.description}
                        </p>

                        {/* Deliverables */}
                        <div className="rounded-sm border border-border bg-bg-elevated p-5 md:p-6">
                            <h3 className="mb-5 text-xs font-medium uppercase tracking-label text-text-muted">
                                What I can deliver
                            </h3>

                            <ul className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                                {service.deliverables.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-3 text-sm leading-relaxed text-text-secondary"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="shrink-0 text-accent-green"
                                        >
                                            ↳
                                        </span>

                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Stack>
                </div>

                {/* Supporting information */}
                <aside className="lg:col-span-4 lg:border-l lg:border-border lg:pl-8">
                    <Stack space="lg">
                        <div>
                            <h3 className="mb-3 text-xs font-medium uppercase tracking-label text-text-muted">
                                Ideal collaborators
                            </h3>

                            <p className="text-sm leading-relaxed text-text-secondary">
                                {service.clients}
                            </p>
                        </div>

                        <div className="border-t border-border pt-5">
                            <h3 className="mb-3 text-xs font-medium uppercase tracking-label text-text-muted">
                                Relevant experience
                            </h3>

                            <p className="mb-4 text-sm leading-relaxed text-text-secondary">
                                {service.evidence}
                            </p>

                            <TextLink
                                href={service.evidenceHref}
                                className="text-sm"
                            >
                                Explore related work
                            </TextLink>
                        </div>
                    </Stack>
                </aside>
            </div>
        </article>
    );
}

export default function WorkWithMePage() {
    return (
        <SiteFrame>
            {/* Introduction */}
            <Section className="!pb-10">
                <Stack space="lg" className="max-w-3xl">
                    <Badge variant="accent">
                        Work with me
                    </Badge>

                    <Heading as="h1" size="xl" offset>
                        From complex questions to useful ideas.
                    </Heading>

                    <p className="text-lg leading-relaxed text-text-secondary">
                        I offer independent research, writing and
                        technical development for organisations
                        working on interesting problems.
                    </p>

                    <p className="max-w-2xl text-base leading-relaxed text-text-secondary">
                        With a background in philosophy, computer
                        science and emerging technology research,
                        I bring a cross-disciplinary approach to
                        understanding, communicating and solving
                        problems.
                    </p>

                    <Button href="/contact/">
                        Discuss a project
                    </Button>
                </Stack>
            </Section>

            {/* Services */}
            <Section className="!py-0">
                {services.map((service) => (
                    <ServiceSection
                        key={service.id}
                        service={service}
                    />
                ))}
            </Section>

            {/* Process */}
            <Section divider>
                <Stack space="lg">
                    <Badge variant="accent">
                        Collaboration
                    </Badge>

                    <Heading as="h2" size="md">
                        How I work
                    </Heading>

                    <div className="grid gap-6 md:grid-cols-3">
                        {[
                            {
                                number: "01",
                                title: "Understand",
                                description:
                                    "We discuss your question, goals, audience and the outcome you need.",
                            },
                            {
                                number: "02",
                                title: "Scope",
                                description:
                                    "I propose an approach, deliverables, timeline and project fee.",
                            },
                            {
                                number: "03",
                                title: "Deliver",
                                description:
                                    "I carry out the work, share progress and refine the result through feedback.",
                            },
                        ].map((step) => (
                            <div
                                key={step.number}
                                className="border-t border-border pt-5"
                            >
                                <span className="text-xs text-accent-green">
                                    {step.number}
                                </span>

                                <h3 className="mb-3 mt-3 font-display text-lg font-semibold">
                                    {step.title}
                                </h3>

                                <p className="text-sm leading-relaxed text-text-secondary">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </Stack>
            </Section>

            {/* Contact */}
            <Section divider>
                <Stack space="md" className="max-w-2xl">
                    <Heading as="h2" size="lg" offset>
                        Let's work together.
                    </Heading>

                    <p className="text-base leading-relaxed text-text-secondary">
                        Tell me about the question you're exploring,
                        the project you're developing, or where
                        you need help.
                    </p>

                    <Button href="/contact/">
                        Get in touch
                    </Button>
                </Stack>
            </Section>
        </SiteFrame>
    );
}

export const Head = () => (
    <>
        <title>Work with me | Zoe Isabelle Clark</title>
        <meta
            name="description"
            content="Independent research, commissioned writing and creative technology development."
        />
    </>
);
