"use client";

import { useState } from "react";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Chip,
  Input,
  Modal,
  Separator,
  Skeleton,
  Spinner,
  Tabs,
} from "@heroui/react";
import { ThemeToggle } from "@/components/theme-toggle";

/**
 * Visual sanity-check page for the HeroUI v3 + Tailwind v4 + dark-mode setup.
 *
 * This route is NOT part of the assessment. It is a scratch playground used to
 * confirm the stack renders correctly in both light and dark mode. Feel free
 * to delete this folder (`app/showcase`) and the ThemeToggle component once
 * you're comfortable with the stack — or reuse any piece of it.
 */
export default function ShowcasePage() {
  const [search, setSearch] = useState("");

  return (
    <main className="container mx-auto max-w-5xl px-4 py-8 space-y-10">
      <header className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold">HeroUI Showcase</h1>
          <p className="text-foreground/70 text-sm mt-1">
            Verify that dark/light mode and the main components work correctly.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <Separator />

      <Section title="Buttons" description="Semantic variants + sizes.">
        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="tertiary">Tertiary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="outline">Outline</Button>
          <Button isDisabled>Disabled</Button>
        </div>
      </Section>

      <Section title="Chips" description="For character status badges use these colors.">
        <div className="flex flex-wrap gap-2">
          <Chip color="success">Alive</Chip>
          <Chip color="danger">Dead</Chip>
          <Chip color="default">Unknown</Chip>
          <Chip color="accent">Accent</Chip>
          <Chip color="warning">Warning</Chip>
          <Chip variant="soft" color="success">
            Soft
          </Chip>
          <Chip variant="tertiary" color="accent">
            Tertiary
          </Chip>
        </div>
      </Section>

      <Section title="Inputs" description="Native Input used for client-side search.">
        <div className="max-w-sm space-y-3">
          <Input
            placeholder="Search by name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <p className="text-xs text-foreground/60">You typed: {search || "—"}</p>
        </div>
      </Section>

      <Section title="Avatars + Badge" description="How avatars combine with Badge.Anchor.">
        <div className="flex items-center gap-6">
          <Badge.Anchor>
            <Avatar>
              <Avatar.Fallback>RM</Avatar.Fallback>
            </Avatar>
            <Badge color="success" placement="bottom-right" size="sm" />
          </Badge.Anchor>
          <Badge.Anchor>
            <Avatar>
              <Avatar.Fallback>JD</Avatar.Fallback>
            </Avatar>
            <Badge color="danger" size="sm">
              3
            </Badge>
          </Badge.Anchor>
          <Badge.Anchor>
            <Avatar>
              <Avatar.Fallback>AB</Avatar.Fallback>
            </Avatar>
            <Badge color="accent" size="sm">
              New
            </Badge>
          </Badge.Anchor>
        </div>
      </Section>

      <Section
        title="Card"
        description="The main container for each character in the assessment."
      >
        <Card className="max-w-sm">
          <Card.Header>
            <Card.Title>Rick Sanchez</Card.Title>
            <Card.Description>Human · Male</Card.Description>
          </Card.Header>
          <Card.Content>
            <div className="flex items-center gap-3">
              <Chip color="success" size="sm">
                Alive
              </Chip>
              <span className="text-sm text-foreground/70">Earth (C-137)</span>
            </div>
          </Card.Content>
          <Card.Footer>
            <Button variant="secondary" size="sm">
              Details
            </Button>
          </Card.Footer>
        </Card>
      </Section>

      <Section title="Skeleton + Spinner" description="Loading states.">
        <div className="flex items-start gap-6">
          <div className="space-y-2 w-64">
            <Skeleton className="h-32 w-full rounded-lg" />
            <Skeleton className="h-4 w-3/4 rounded" />
            <Skeleton className="h-4 w-1/2 rounded" />
          </div>
          <Spinner />
        </div>
      </Section>

      <Section title="Alerts" description="For the error state of the character list.">
        <div className="space-y-3">
          <Alert status="success">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Everything looks good</Alert.Title>
              <Alert.Description>Apollo Client is wired up correctly.</Alert.Description>
            </Alert.Content>
          </Alert>
          <Alert status="danger">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Something went wrong</Alert.Title>
              <Alert.Description>
                Failed to fetch characters. Please try again.
              </Alert.Description>
            </Alert.Content>
          </Alert>
        </div>
      </Section>

      <Section title="Tabs" description="Candidate option for splitting All / Favorites.">
        <Tabs defaultSelectedKey="all" className="w-full">
          <Tabs.ListContainer>
            <Tabs.List aria-label="Character views">
              <Tabs.Tab id="all">
                All characters
                <Tabs.Indicator />
              </Tabs.Tab>
              <Tabs.Tab id="favorites">
                Favorites
                <Tabs.Indicator />
              </Tabs.Tab>
            </Tabs.List>
          </Tabs.ListContainer>
          <Tabs.Panel id="all" className="pt-4">
            <p className="text-sm text-foreground/70">All characters go here.</p>
          </Tabs.Panel>
          <Tabs.Panel id="favorites" className="pt-4">
            <p className="text-sm text-foreground/70">
              Only favorites (loaded from localStorage) go here.
            </p>
          </Tabs.Panel>
        </Tabs>
      </Section>

      <Section
        title="Modal"
        description="Optional bonus: open it on card click with extra details."
      >
        <Modal>
          <Button variant="secondary">Open modal</Button>
          <Modal.Backdrop>
            <Modal.Container>
              <Modal.Dialog className="sm:max-w-[360px]">
                <Modal.CloseTrigger />
                <Modal.Header>
                  <Modal.Heading>Character details</Modal.Heading>
                </Modal.Header>
                <Modal.Body>
                  <p className="text-sm text-foreground/80">
                    This is where you would show origin, location, and episode count.
                  </p>
                </Modal.Body>
                <Modal.Footer>
                  <Button slot="close" className="w-full">
                    Close
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal>
      </Section>
    </main>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="text-sm text-foreground/60">{description}</p>
      </div>
      {children}
    </section>
  );
}
