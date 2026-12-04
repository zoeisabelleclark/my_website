
import React from "react";
import { SiteFrame } from "../components/ui/SiteFrame";
import { Section } from "../components/ui/Section";
import { Grid } from "../components/ui/Grid";
import { Stack } from "../components/ui/Stack";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Heading } from "../components/ui/Heading";
import { TextLink } from "../components/ui/TextLink";
import { Button } from "../components/ui/Button";
import { PortfolioCard } from "../components/ui/PortfolioCard";
import { ContactCTA } from "../components/ui/ContactCTA";

import { services } from "../data/services";
import { research } from "../data/research";
import { projects } from "../data/projects";
import { writing } from "../data/writing";

import heroImage from "../images/me2.jpeg";
import escherImage from "../images/Hand_with_Reflecting_Sphere.jpg";

const featuredWork = [
    {
        ...research.find((item) => item.id === "quantum-computing"),
        href: "/research/",
        linkLabel: "Explore research",
    },
    projects.find((item) => item.id === "central-asian-atlas"),
    writing.find((item) => item.id === "road-to-osh"),
].filter(Boolean);

export default function HomePage() {
    return (
        <SiteFrame>
            {/* Hero */}
            <Section>
                <Grid cols="default" gap="lg" className="items-center">
                    <div className="md:col-span-7">
                        <Stack space="lg">
                            <Badge>
                                Independent researcher / writer / developer
                            </Badge>

                            <Heading
                                as="h1"
                                size="xl"
                                offset
                                className="max-w-4xl"
                            >
                                Seeing the connections in everything.
                            </Heading>

                            <p className="max-w-2xl text-lg text-text-secondary">
                                I work at the intersection of technology,
                                philosophy and society — investigating complex
                                questions, communicating difficult ideas and
                                building tools that help us understand them.
                            </p>

                            <div className="flex flex-wrap gap-3">
                                <Button href="/work-with-me/">
                                    Work with me
                                </Button>

                                <Button
                                    href="#selected-work"
                                    variant="secondary"
                                >
                                    Explore my work
                                </Button>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-text-muted">
                                <span
                                    aria-hidden="true"
                                    className="h-2 w-2 rounded-full bg-accent-green"
                                />
                                Available for freelance research, writing
                                and technical projects
                            </div>
                        </Stack>
                    </div>

                    <div className="md:col-span-5">
                        <figure>
                            <img
                                src={escherImage}
                                alt="Hand with Reflecting Sphere by M. C. Escher"
                                className="w-full h-[420px] object-cover object-[center_20%] rounded-sm"
                            />

                            <figcaption className="mt-2 text-xs text-text-muted">
                                M. C. Escher — Hand with Reflecting Sphere
                            </figcaption>
                        </figure>
                    </div>
                </Grid>
            </Section>

            {/* Services */}
            <Section divider>
                <Stack space="lg">
                    <Badge variant="accent">01 / Areas of practice</Badge>

                    <Heading as="h2" size="lg">
                        How I can help
                    </Heading>

                    <Grid cols="three">
                        {services.map((service) => (
                            <Card
                                key={service.id}
                                className="flex h-full flex-col"
                            >
                                <Stack space="md" className="flex-1">
                                    <div className="flex items-center justify-between">
                                        <Badge variant="muted">
                                            {service.number}
                                        </Badge>

                                        <span className="text-xs uppercase tracking-label text-text-muted">
                                            {service.label}
                                        </span>
                                    </div>

                                    <Heading as="h3" size="sm">
                                        {service.title}
                                    </Heading>

                                    <p className="text-sm text-text-secondary">
                                        {service.summary}
                                    </p>
                                </Stack>

                                <div className="mt-6">
                                    <TextLink
                                        href={`/work-with-me/#${service.id}`}
                                    >
                                        Learn more
                                    </TextLink>
                                </div>
                            </Card>
                        ))}
                    </Grid>
                </Stack>
            </Section>

            {/* Featured portfolio */}
            <Section
                id="selected-work"
                divider
                className="scroll-mt-32"
            >
                <Stack space="lg">
                    <Badge variant="accent">02 / Selected work</Badge>

                    <Heading as="h2" size="lg">
                        Research, writing and experiments.
                    </Heading>

                    <p className="max-w-2xl text-text-secondary">
                        A selection of work spanning technology, philosophy,
                        geography and culture.
                    </p>

                    <Grid cols="three">
                        {featuredWork.map((item) => (
                            <PortfolioCard key={item.id} item={item} />
                        ))}
                    </Grid>

                    <div className="flex flex-wrap gap-6">
                        <TextLink href="/research/">
                            All research
                        </TextLink>
                        <TextLink href="/writing/">
                            All writing
                        </TextLink>
                        <TextLink href="/projects/">
                            All projects
                        </TextLink>
                    </div>
                </Stack>
            </Section>

            {/* Bio */}
            <Section divider>
                <Grid cols="default" gap="lg" className="items-center">
                    <div className="md:col-span-7">
                        <Stack space="lg">
                            <Badge variant="accent">03 / About</Badge>

                            <Heading as="h2" size="lg">
                                A cross-disciplinary practice.
                            </Heading>

                            <p className="text-lg text-text-secondary">
                                My background spans philosophy, computer
                                science and emerging technology research.
                            </p>

                            <p className="text-text-secondary">
                                I'm interested in how technical, cultural,
                                political and philosophical systems interact.
                                I believe the most interesting questions
                                rarely fit neatly within a single discipline.
                            </p>

                            <p className="text-text-secondary">
                                My work combines independent research,
                                writing and software development, alongside
                                my wider interests in language, culture and
                                the fundamental nature of reality.
                            </p>

                            <div className="flex flex-wrap gap-5">
                                <TextLink href="/about/">
                                    More about me
                                </TextLink>

                                <TextLink href="https://www.linkedin.com/in/zoeclark014/">
                                    Professional experience
                                </TextLink>
                            </div>
                        </Stack>
                    </div>

                    <div className="md:col-span-5">
                        <img
                            src={heroImage}
                            alt="Zoe Isabelle Clark"
                            loading="lazy"
                            className="w-full h-[420px] object-cover object-[center_20%] rounded-sm"
                        />
                    </div>
                </Grid>
            </Section>

            <ContactCTA />
        </SiteFrame>
    );
}

export const Head = () => (
    <>
        <title>
            Zoe Isabelle Clark | Independent Researcher, Writer & Developer
        </title>
        <meta
            name="description"
            content="Independent research, commissioned writing and creative technology at the intersection of technology, philosophy and society."
        />
    </>
);
