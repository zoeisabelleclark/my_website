
import React from "react";
import { SiteFrame } from "../components/ui/SiteFrame";
import { Section } from "../components/ui/Section";
import { Grid } from "../components/ui/Grid";
import { Stack } from "../components/ui/Stack";
import { Heading } from "../components/ui/Heading";
import { Badge } from "../components/ui/Badge";
import { TextLink } from "../components/ui/TextLink";
import { ContactCTA } from "../components/ui/ContactCTA";

import portrait from "../images/me2.jpeg";

export default function AboutPage() {
    return (
        <SiteFrame>
            <Section>
                <Grid cols="default" gap="lg" className="items-center">
                    <div className="md:col-span-7">
                        <Stack space="lg">
                            <Badge variant="accent">About me</Badge>

                            <Heading as="h1" size="xl" offset>
                                Between disciplines.
                            </Heading>

                            <p className="text-lg text-text-secondary">
                                I'm an independent researcher, writer and
                                developer with a background in philosophy
                                and computer science.
                            </p>

                            <p className="text-text-secondary">
                                I'm fascinated by the connections between
                                seemingly unrelated things — between language
                                and logic, technology and society, culture
                                and identity, philosophy and mathematics.
                            </p>

                            <TextLink href="https://www.linkedin.com/in/zoeclark014/">
                                View my professional experience
                            </TextLink>
                        </Stack>
                    </div>

                    <div className="md:col-span-5">
                        <img
                            src={portrait}
                            alt="Zoe Isabelle Clark"
                            className="w-full h-[420px] object-cover rounded-sm"
                        />
                    </div>
                </Grid>
            </Section>

            <Section divider>
                <Grid cols="default" gap="lg">
                    <div className="md:col-span-4">
                        <Badge variant="muted">01 / Background</Badge>
                        <Heading as="h2" size="md">
                            How I got here
                        </Heading>
                    </div>

                    <div className="md:col-span-8">
                        <Stack space="lg" className="text-text-secondary">
                            <p>
                                I studied philosophy at the University of
                                Edinburgh before completing a master's
                                degree in computer science at the
                                University of Bristol.
                                My academic research has ranged from
                                metaphysics and the philosophy of
                                consciousness to human-computer interaction
                                and participatory design.
                            </p>

                            <p>
                                I subsequently worked as a software
                                developer and emerging technology researcher
                                in asset management, investigating topics
                                including quantum computing and artificial
                                intelligence.
                            </p>

                            <p>
                                In 2026, I left that role to pursue
                                independent research, travel and language
                                learning, spending several months studying
                                Russian in Central Asia.
                            </p>
                        </Stack>
                    </div>
                </Grid>
            </Section>

            <Section divider>
                <Grid cols="default" gap="lg">
                    <div className="md:col-span-4">
                        <Badge variant="muted">02 / Approach</Badge>

                        <Heading as="h2" size="md">
                            Seeing connections
                        </Heading>
                    </div>

                    <div className="md:col-span-8">
                        <Stack space="lg" className="text-text-secondary">
                            <p>
                                The philosopher Gottfried Wilhelm Leibniz
                                understood reality through the
                                interconnection of all things.
                                I've increasingly found that the most
                                interesting insights emerge when we look
                                beyond the boundaries of individual
                                disciplines and consider how things fit
                                into a wider system.
                            </p>

                            <p>
                                My work brings together the analytical
                                approach of philosophy, the practical
                                capabilities of computer science and
                                a curiosity about the social and cultural
                                world.
                            </p>
                        </Stack>
                    </div>
                </Grid>
            </Section>

            <ContactCTA />
        </SiteFrame>
    );
}

export const Head = () => (
    <title>About | Zoe Isabelle Clark</title>
);
