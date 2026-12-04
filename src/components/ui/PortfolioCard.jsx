
import React from "react";
import { Card } from "./Card";
import { Stack } from "./Stack";
import { Badge } from "./Badge";
import { Heading } from "./Heading";
import { TextLink } from "./TextLink";

export function PortfolioCard({ item }) {
    const external = item.href?.startsWith("https://");

    return (
        <Card className="flex h-full flex-col">
            <Stack space="md" className="flex-1">
                {item.image && (
                    <img
                        src={item.image}
                        alt={item.imageAlt || ""}
                        loading="lazy"
                        className="aspect-[16/10] w-full rounded-sm object-cover"
                    />
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="muted">{item.category}</Badge>

                    {item.type && (
                        <span className="text-xs text-text-muted">
                            {item.type}
                        </span>
                    )}
                </div>

                <Heading as="h3" size="sm">
                    {item.title}
                </Heading>

                <p className="text-sm leading-relaxed text-text-secondary">
                    {item.description}
                </p>

                {item.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                            <Badge key={tag} variant="muted">
                                {tag}
                            </Badge>
                        ))}
                    </div>
                )}
            </Stack>

            <div className="mt-6 border-t border-border pt-4">
                {item.href ? (
                    <TextLink
                        href={item.href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                    >
                        {item.linkLabel || "Explore work"}
                    </TextLink>
                ) : (
                    <span className="text-xs text-text-muted">
                        {item.status || "In development"}
                    </span>
                )}
            </div>
        </Card>
    );
}
