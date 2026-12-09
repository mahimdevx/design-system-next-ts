import type { ComponentProps } from "react";

import {
  ArrowRight,
  Bell,
  Bold,
  Check,
  CircleCheck,
  CircleDot,
  CircleX,
  Code,
  Info,
  Italic,
  Plus,
  Search,
  Share2,
  Strikethrough,
  TriangleAlert,
  Underline,
  User,
  Users
} from "lucide-react";

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@components/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@components/avatar";
import { Badge } from "@components/badge";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage
} from "@components/breadcrumb";
import { Button } from "@components/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@components/card";
import { Checkbox } from "@components/checkbox";
import { Container } from "@components/container";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@components/dialog";
import { Grid } from "@components/grid";
import { Heading, headingElements, headingVariants } from "@components/heading";
import { Icon } from "@components/icon";
import { Input, inputTypes } from "@components/input";
import { Label } from "@components/label";
import { Link } from "@components/link";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger
} from "@components/popover";
import { Radio } from "@components/radio";
import { Section } from "@components/section";
import { Select } from "@components/select";
import { Stack } from "@components/stack";
import { Switch } from "@components/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@components/tabs";
import { Text } from "@components/text";
import { Textarea } from "@components/textarea";
import { ThemeToggle } from "@components/theme-toggle";
import {
  Tooltip,
  TooltipContent,
  TooltipRoot,
  TooltipTrigger
} from "@components/tooltip";
import { LogoMark } from "@assets/icons/logo-mark";

import { CalendarSamples } from "./calendar-samples";
import { DropdownMenuSamples } from "./dropdown-menu-samples";
import { ToasterSamples } from "./toaster-samples";

const buttonVariantNames = [
  "primary",
  "secondary",
  "accent",
  "soft",
  "outline",
  "muted",
  "destructive",
  "link"
] as const;

const buttonSizes = ["xxs", "xs", "sm", "base", "lg", "xl"] as const;

const iconSizes = ["xs", "sm", "base", "lg", "xl"] as const;

const colorTokens = [
  { name: "background", swatch: "bg-background text-foreground" },
  { name: "primary", swatch: "bg-primary text-primary-foreground" },
  { name: "secondary", swatch: "bg-secondary text-secondary-foreground" },
  { name: "muted", swatch: "bg-muted text-muted-foreground" },
  { name: "accent", swatch: "bg-accent text-accent-foreground" },
  { name: "destructive", swatch: "bg-destructive text-destructive-foreground" },
  { name: "success", swatch: "bg-success text-success-foreground" },
  { name: "warning", swatch: "bg-warning text-warning-foreground" },
  { name: "card", swatch: "bg-card text-card-foreground" },
  { name: "popover", swatch: "bg-popover text-popover-foreground" }
];

const chartTokens = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5"
];

const textVariantNames = ["lead", "p", "small", "caption", "overline", "label"] as const;

const badgeVariantNames = [
  "primary",
  "secondary",
  "accent",
  "soft",
  "outline",
  "muted",
  "success",
  "warning",
  "destructive"
] as const;

const alertSamples = [
  { variant: "primary", icon: Info },
  { variant: "secondary", icon: Info },
  { variant: "accent", icon: Info },
  { variant: "soft", icon: Info },
  { variant: "outline", icon: Info },
  { variant: "muted", icon: Info },
  { variant: "success", icon: CircleCheck },
  { variant: "warning", icon: TriangleAlert },
  { variant: "destructive", icon: CircleX }
] as const;

// A small inline image, so the sample needs no file or remote host
const avatarSample =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%232f6bff'/%3E%3Ccircle cx='20' cy='16' r='7' fill='%23fff'/%3E%3Ccircle cx='20' cy='38' r='14' fill='%23fff'/%3E%3C/svg%3E";

// Icon buttons named by aria-label, with the tooltip as the sighted label plus a shortcut
// Dummy terms, long enough to scroll on a phone
const terms = [
  [
    "Using the service",
    "You may use the service for personal and business projects. Accounts are for one person; teams invite each member."
  ],
  [
    "Your content",
    "You keep the rights to what you upload. You give us permission to store and display it so the service can work."
  ],
  [
    "Payments",
    "Paid plans renew each month until cancelled. Cancelling stops the next renewal; the current month stays active."
  ],
  [
    "Acceptable use",
    "No spam, malware or content that breaks the law. We may suspend accounts that put other people at risk."
  ],
  [
    "Availability",
    "We aim for the service to be available at all times, but maintenance and outages can happen."
  ],
  [
    "Changes",
    "We announce changes to these terms 30 days before they apply. Continuing to use the service means accepting them."
  ],
  [
    "Contact",
    "Questions about these terms go to the support page. We answer within two working days."
  ]
] as const;

const formatting = [
  { label: "Bold", icon: Bold, keys: "Ctrl B" },
  { label: "Italic", icon: Italic, keys: "Ctrl I" },
  { label: "Underline", icon: Underline, keys: "Ctrl U" },
  { label: "Strikethrough", icon: Strikethrough, keys: "Ctrl Shift X" }
];

const tooltipSides = ["top", "right", "bottom", "left"] as const;

const inputSizes = ["sm", "base", "lg", "xl"] as const;

// One sample per input type: its Input props plus a label and a hint. Keyed by inputTypes,
// so a new type fails the typecheck here until it gets a sample
const inputTypeSamples: {
  [Type in (typeof inputTypes)[number]]: ComponentProps<typeof Input> & {
    type: Type;
    label: string;
    hint: string;
  };
} = {
  text: {
    type: "text",
    label: "Full name",
    hint: "Any characters.",
    autoComplete: "name"
  },
  email: {
    type: "email",
    label: "Work email",
    hint: "Email keyboard on phones; checks for an @ on submit.",
    autoComplete: "email"
  },
  password: {
    type: "password",
    label: "Password",
    hint: "At least 12 characters; password managers fill it.",
    autoComplete: "new-password",
    minLength: 12
  },
  search: {
    type: "search",
    label: "Search",
    hint: "Search key on the phone keyboard."
  },
  tel: {
    type: "tel",
    label: "Phone",
    hint: "Number pad on phones; spaces, dashes and + are fine.",
    autoComplete: "tel"
  },
  url: {
    type: "url",
    label: "Website",
    hint: "URL keyboard on phones; checks for a full address on submit.",
    autoComplete: "url"
  },
  number: {
    type: "number",
    label: "Quantity",
    hint: "A quantity from 1 to 10; the arrow keys step it by 1.",
    min: 1,
    max: 10,
    step: 1,
    defaultValue: 1
  }
};

const sections = [
  "colors",
  "typography",
  "buttons",
  "badges",
  "alerts",
  "cards",
  "avatars",
  "calendars",
  "tooltips",
  "tabs",
  "forms",
  "breadcrumbs",
  "icons",
  "layout"
];

export default function FoundationsPage() {
  const sampleClasses =
    "flex h-16 items-center justify-center rounded-md border bg-muted text-sm font-medium text-muted-foreground";

  return (
    <Container size="md" asChild>
      <main>
        <Section spacing="sm" asChild>
          <header>
            <Stack direction="row" align="start" justify="between" gap="4">
              <Stack gap="2">
                <Heading as="h1">Foundations</Heading>
                <Text variant="lead">
                  Design tokens, type and core components, in light and dark mode.
                </Text>
              </Stack>

              <ThemeToggle />
            </Stack>
          </header>
        </Section>

        <Section spacing="sm" aria-labelledby="colors">
          <Stack>
            <Heading as="h2" size="h3" id="colors">
              Colors
            </Heading>

            <Grid asChild minItemWidth="9rem" gap="3">
              <ul>
                {colorTokens.map((token) => (
                  <li
                    key={token.name}
                    className={`${token.swatch} flex h-24 items-end rounded-lg border p-3 text-sm font-medium`}
                  >
                    {token.name}
                  </li>
                ))}
              </ul>
            </Grid>

            <Stack asChild direction="row" gap="3">
              <ul aria-label="Chart colors">
                {chartTokens.map((swatch, index) => (
                  <li key={swatch} className={`${swatch} size-12 rounded-md`}>
                    <span className="sr-only">chart-{index + 1}</span>
                  </li>
                ))}
              </ul>
            </Stack>
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="typography">
          <Stack>
            <Heading as="h2" size="h3" id="typography">
              Typography
            </Heading>

            <Text className="text-muted-foreground">
              Headings are fluid: resize the window to see them scale between mobile and
              desktop sizes.
            </Text>

            <Stack asChild gap="0" className="divide-y">
              <ul>
                {headingElements.map((size) => (
                  <Stack asChild key={size} gap="1" className="py-4">
                    <li>
                      <Text variant="overline" className="text-muted-foreground">
                        {size}
                      </Text>
                      {/* Visual samples, not page sections: a <p> keeps them out of the outline */}
                      <p className={headingVariants({ size })}>
                        The quick brown fox jumps over the lazy dog
                      </p>
                    </li>
                  </Stack>
                ))}

                {textVariantNames.map((variant) => (
                  <Stack asChild key={variant} gap="1" className="py-4">
                    <li>
                      <Text variant="overline" className="text-muted-foreground">
                        {variant}
                      </Text>
                      <Text variant={variant}>
                        The quick brown fox jumps over the lazy dog
                      </Text>
                    </li>
                  </Stack>
                ))}
              </ul>
            </Stack>

            <Heading as="h3" size="h5">
              Plain HTML
            </Heading>
            <Text>
              Inline elements need no component: <strong>strong</strong>,{" "}
              <em>emphasis</em>, <mark>highlighted</mark>, <code>pnpm dev</code> and{" "}
              <kbd>Ctrl</kbd> + <kbd>K</kbd>.
            </Text>
            <blockquote>
              Typography is the craft of endowing human language with a durable visual
              form.
            </blockquote>
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="buttons">
          <Stack>
            <Heading as="h2" size="h3" id="buttons">
              Buttons
            </Heading>

            <Stack direction="row" align="center" gap="3" wrap>
              {buttonVariantNames.map((variant) => (
                <Button key={variant} variant={variant}>
                  {variant}
                </Button>
              ))}
            </Stack>

            <Stack direction="row" align="center" gap="3" wrap>
              {buttonSizes.map((size) => (
                <Button key={size} size={size}>
                  {size}
                </Button>
              ))}
            </Stack>

            <Stack direction="row" align="center" gap="3" wrap>
              <Button>
                <Icon as={Plus} />
                With icon
              </Button>
              <Button variant="outline" rounded>
                Rounded
                <Icon as={ArrowRight} />
              </Button>
              <Button variant="accent" iconOnly rounded aria-label="Add item">
                <Icon as={Plus} />
              </Button>
              <Button disabled>Disabled</Button>
              <Button variant="soft" asChild>
                <a href="#buttons">Link as button</a>
              </Button>
            </Stack>
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="badges">
          <Stack>
            <Heading as="h2" size="h3" id="badges">
              Badges
            </Heading>

            <Stack direction="row" align="center" gap="3" wrap>
              {badgeVariantNames.map((variant) => (
                <Badge key={variant} variant={variant}>
                  {variant}
                </Badge>
              ))}
            </Stack>

            <Stack direction="row" align="center" gap="3" wrap>
              <Badge variant="success" rounded>
                <Icon as={Check} />
                Published
              </Badge>
              <Badge variant="muted" rounded>
                Design systems
              </Badge>
              <Badge variant="outline" rounded asChild>
                <a href="#badges">Link badge</a>
              </Badge>
            </Stack>
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="alerts">
          <Stack>
            <Heading as="h2" size="h3" id="alerts">
              Alerts
            </Heading>

            <Stack gap="3">
              {alertSamples.map(({ variant, icon }) => (
                <Alert key={variant} variant={variant}>
                  <Icon as={icon} />
                  <AlertTitle>{variant} alert</AlertTitle>
                  <AlertDescription>
                    A short description of what happened and{" "}
                    <Link href="#alerts">what to do next</Link>.
                  </AlertDescription>
                </Alert>
              ))}

              <Alert variant="outline">
                <Icon as={Bell} />
                <AlertTitle>With an action</AlertTitle>
                <AlertDescription>
                  The action stays beside the text, however long the text is, and moves
                  below it on a phone.
                </AlertDescription>
                <AlertAction>
                  <Button variant="outline" size="xs">
                    Undo
                  </Button>
                </AlertAction>
              </Alert>

              <Alert variant="outline">
                <Icon as={Info} />
                <AlertTitle>
                  <h3>Heading in the title</h3>
                </AlertTitle>
                <AlertDescription>
                  In the page outline, with the same look as any other title.
                </AlertDescription>
              </Alert>

              <Alert variant="muted">
                <AlertDescription>
                  Just a description: no icon, no title, no action.
                </AlertDescription>
              </Alert>
            </Stack>
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="cards">
          <Stack>
            <Heading as="h2" size="h3" id="cards">
              Cards
            </Heading>

            <Grid minItemWidth="18rem" gap="4">
              <Card>
                <CardHeader>
                  <CardTitle>Every part</CardTitle>
                  <CardDescription>Header, action, content and footer.</CardDescription>
                  <CardAction>
                    <Button variant="outline" size="xs">
                      Edit
                    </Button>
                  </CardAction>
                </CardHeader>
                <CardContent>
                  <Text variant="small">
                    Every part is optional, so use only what you need.
                  </Text>
                </CardContent>
                <CardFooter>
                  <Button size="xs">Save</Button>
                  <Button variant="outline" size="xs">
                    Cancel
                  </Button>
                </CardFooter>
              </Card>

              <Card size="sm">
                <CardHeader>
                  <CardTitle>Small</CardTitle>
                  <CardDescription>Tighter padding on every part.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Text variant="small">One size prop on the card.</Text>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>
                    <h3>Heading in a card title</h3>
                  </CardTitle>
                  <CardDescription>
                    In the page outline, with the same look.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card asChild>
                <a href="#cards">
                  <CardHeader>
                    <CardTitle>Link card</CardTitle>
                    <CardDescription>The whole card is clickable.</CardDescription>
                  </CardHeader>
                </a>
              </Card>
            </Grid>
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="avatars">
          <Stack>
            <Heading as="h2" size="h3" id="avatars">
              Avatars
            </Heading>

            <Stack direction="row" align="center" gap="4" wrap>
              <Avatar size="sm">
                <AvatarImage src={avatarSample} alt="Small sample person" />
                <AvatarFallback>SP</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarImage src={avatarSample} alt="Sample person" />
                <AvatarFallback>SP</AvatarFallback>
              </Avatar>
              <Avatar size="sm">
                <AvatarFallback>MO</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>MO</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>
                  <Icon as={User} />
                </AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback className="bg-accent text-accent-foreground">
                  RX
                </AvatarFallback>
              </Avatar>
            </Stack>
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="calendars">
          <Stack>
            <Heading as="h2" size="h3" id="calendars">
              Calendars
            </Heading>

            <CalendarSamples />
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="tooltips">
          <Stack gap="6">
            <Heading as="h2" size="h3" id="tooltips">
              Tooltips
            </Heading>

            <Stack direction="row" gap="1" role="toolbar" aria-label="Text formatting">
              {formatting.map(({ label, icon, keys }) => (
                <Tooltip
                  key={label}
                  content={
                    <>
                      {label} <kbd>{keys}</kbd>
                    </>
                  }
                  delayDuration={0}
                >
                  <Button variant="muted" size="sm" iconOnly aria-label={label}>
                    <Icon as={icon} />
                  </Button>
                </Tooltip>
              ))}
            </Stack>

            <Stack direction="row" gap="3" wrap>
              {tooltipSides.map((side) => (
                <Tooltip key={side} content={`Opens on the ${side}`} side={side}>
                  <Button variant="outline" size="sm">
                    {side}
                  </Button>
                </Tooltip>
              ))}

              {/* The parts, for what the shortcut doesn't cover (here: align) */}
              <TooltipRoot>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm">
                    top start
                  </Button>
                </TooltipTrigger>
                <TooltipContent align="start">Aligned to the start edge</TooltipContent>
              </TooltipRoot>
            </Stack>
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="dropdown-menus">
          <Stack gap="6">
            <Heading as="h2" size="h3" id="dropdown-menus">
              Dropdown menus
            </Heading>

            <DropdownMenuSamples />
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="popovers">
          <Stack gap="6">
            <Heading as="h2" size="h3" id="popovers">
              Popovers
            </Heading>

            <Stack direction="row" gap="3" align="center" wrap>
              {/* Controls inside: focus moves to the first one */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Icon as={Share2} />
                    Share
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="start">
                  <PopoverHeader>
                    <PopoverTitle>Share this page</PopoverTitle>
                    <PopoverDescription>
                      Anyone with the link can view it. Links expire after 30 days.
                    </PopoverDescription>
                  </PopoverHeader>
                  <Stack direction="row" gap="2" justify="end">
                    <PopoverClose asChild>
                      <Button variant="outline" size="xs">
                        Cancel
                      </Button>
                    </PopoverClose>
                    <PopoverClose asChild>
                      <Button size="xs">Copy link</Button>
                    </PopoverClose>
                  </Stack>
                </PopoverContent>
              </Popover>

              {/* Text only: the panel itself takes focus, so screen readers read it */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="muted"
                    size="sm"
                    iconOnly
                    rounded
                    aria-label="About weekly active users"
                  >
                    <Icon as={Info} />
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="start">
                  <PopoverHeader>
                    <PopoverTitle>Weekly active users</PopoverTitle>
                    <PopoverDescription>
                      People who signed in at least once in the last seven days. Updated
                      every hour; bots and internal accounts are left out.
                    </PopoverDescription>
                  </PopoverHeader>
                </PopoverContent>
              </Popover>
            </Stack>
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="dialogs">
          <Stack gap="6">
            <Heading as="h2" size="h3" id="dialogs">
              Dialogs
            </Heading>

            <Stack direction="row" gap="3" align="center" wrap>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    Keyboard shortcuts
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-sm">
                  <DialogHeader>
                    <DialogTitle>Keyboard shortcuts</DialogTitle>
                    <DialogDescription>Work faster in the editor.</DialogDescription>
                  </DialogHeader>
                  <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 text-sm">
                    {formatting.map(({ label, keys }) => (
                      <div key={label} className="contents">
                        <dt>{label}</dt>
                        <dd>
                          <kbd>{keys}</kbd>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </DialogContent>
              </Dialog>

              {/* Taller than a phone screen: the whole dialog scrolls in the backdrop */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    Terms of service
                  </Button>
                </DialogTrigger>
                <DialogContent showCloseButton={false}>
                  <DialogHeader className="pr-0">
                    <DialogTitle>Terms of service</DialogTitle>
                    <DialogDescription>Last updated on March 1.</DialogDescription>
                  </DialogHeader>
                  <Stack gap="4" className="text-sm">
                    {terms.map(([heading, text]) => (
                      <div key={heading}>
                        <h3 className="text-sm font-semibold tracking-normal">
                          {heading}
                        </h3>
                        <p className="text-muted-foreground">{text}</p>
                      </div>
                    ))}
                  </Stack>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline" size="sm">
                        Decline
                      </Button>
                    </DialogClose>
                    <DialogClose asChild>
                      <Button size="sm">Accept</Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </Stack>
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="toasts">
          <Stack gap="6">
            <Heading as="h2" size="h3" id="toasts">
              Toasts
            </Heading>

            <ToasterSamples />
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="tabs">
          <Stack gap="6">
            <Heading as="h2" size="h3" id="tabs">
              Tabs
            </Heading>

            <Grid minItemWidth="20rem" gap="8">
              <Tabs defaultValue="account">
                <TabsList aria-label="Account settings">
                  <TabsTrigger value="account">Account</TabsTrigger>
                  <TabsTrigger value="password">Password</TabsTrigger>
                  <TabsTrigger value="billing" disabled>
                    Billing
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="account">
                  <Text variant="small">Update your name, email and profile photo.</Text>
                </TabsContent>
                <TabsContent value="password">
                  <Text variant="small">
                    Change your password and sign out other devices.
                  </Text>
                </TabsContent>
                <TabsContent value="billing">
                  <Text variant="small">Manage your plan and invoices.</Text>
                </TabsContent>
              </Tabs>

              <Tabs defaultValue="code">
                <TabsList variant="line" aria-label="Project">
                  <TabsTrigger value="code">
                    <Icon as={Code} />
                    Code
                  </TabsTrigger>
                  <TabsTrigger value="issues">
                    <Icon as={CircleDot} />
                    Issues
                  </TabsTrigger>
                  <TabsTrigger value="team">
                    <Icon as={Users} />
                    Team
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="code" className="pt-2">
                  <Text variant="small">Browse the files and the latest commits.</Text>
                </TabsContent>
                <TabsContent value="issues" className="pt-2">
                  <Text variant="small">Open bugs and requests, newest first.</Text>
                </TabsContent>
                <TabsContent value="team" className="pt-2">
                  <Text variant="small">
                    Invite people or change who can see the project.
                  </Text>
                </TabsContent>
              </Tabs>

              <Tabs defaultValue="general" orientation="vertical" className="gap-6">
                <TabsList variant="line" aria-label="Preferences">
                  <TabsTrigger value="general">General</TabsTrigger>
                  <TabsTrigger value="appearance">Appearance</TabsTrigger>
                  <TabsTrigger value="privacy">Privacy</TabsTrigger>
                </TabsList>
                <TabsContent value="general">
                  <Text variant="small">Language, region and time zone.</Text>
                </TabsContent>
                <TabsContent value="appearance">
                  <Text variant="small">Theme, font size and reduced motion.</Text>
                </TabsContent>
                <TabsContent value="privacy">
                  <Text variant="small">Who can find you and what others can see.</Text>
                </TabsContent>
              </Tabs>
            </Grid>
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="forms">
          <Stack gap="6">
            <Heading as="h2" size="h3" id="forms">
              Forms
            </Heading>

            {/* Base inputs: Label names a field through htmlFor and id, and hints or errors
                are linked with aria-describedby by hand (wrappers will do this later) */}
            <Grid minItemWidth="16rem" gap="6">
              <div className="flex flex-col gap-2">
                <Label htmlFor="sample-email">Email</Label>
                <Input
                  id="sample-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  aria-describedby="sample-email-hint"
                />
                <p id="sample-email-hint" className="text-sm text-muted-foreground">
                  We send the receipt here.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="sample-username">Username</Label>
                <Input
                  id="sample-username"
                  name="username"
                  autoComplete="username"
                  defaultValue="ada lovelace"
                  aria-invalid
                  aria-describedby="sample-username-error"
                />
                <p
                  id="sample-username-error"
                  className="text-sm font-medium text-destructive-text"
                >
                  Use letters, numbers and dashes only, like ada-lovelace
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="sample-company" className="opacity-50">
                  Company
                </Label>
                <Input
                  id="sample-company"
                  name="company"
                  autoComplete="organization"
                  defaultValue="Analytical Engines"
                  disabled
                />
              </div>
            </Grid>

            <Heading as="h3" size="h5">
              Types
            </Heading>
            <Grid minItemWidth="16rem" gap="6">
              {inputTypes.map((type) => {
                const { label, hint, ...input } = inputTypeSamples[type];
                return (
                  <div key={type} className="flex flex-col gap-2">
                    <Label htmlFor={`type-${type}`}>{label}</Label>
                    <Input
                      id={`type-${type}`}
                      name={`type-${type}`}
                      aria-describedby={`type-${type}-hint`}
                      {...input}
                    />
                    <p id={`type-${type}-hint`} className="text-sm text-muted-foreground">
                      {hint}
                    </p>
                  </div>
                );
              })}
              {/* Digits that aren't a quantity: text with a number keyboard keeps leading zeros */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="sample-code">Verification code</Label>
                <Input
                  id="sample-code"
                  name="sample-code"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  pattern="[0-9]{6}"
                  aria-describedby="sample-code-hint"
                />
                <p id="sample-code-hint" className="text-sm text-muted-foreground">
                  6 digits: a text field with the number keyboard, not type=number.
                </p>
              </div>
            </Grid>

            <Heading as="h3" size="h5">
              Sizes
            </Heading>
            {/* Inputs and buttons share heights, so a field and its button line up; a
                textarea of the same size starts its text where the input's text sits */}
            <Stack gap="6">
              {inputSizes.map((size) => (
                <Stack key={size} gap="2" className="max-w-md">
                  <Stack direction="row" gap="2">
                    <Input
                      size={size}
                      type="search"
                      aria-label={`Search, ${size} size`}
                      placeholder="Search"
                    />
                    {/* The name starts with the visible text (WCAG 2.5.3) and tells the buttons apart */}
                    <Button size={size} aria-label={`Go, ${size} size`}>
                      Go
                    </Button>
                  </Stack>
                  <Textarea
                    size={size}
                    aria-label={`Note, ${size} size`}
                    placeholder="Note"
                  />
                  <Select size={size} aria-label={`Sort, ${size} size`}>
                    <option>Newest first</option>
                    <option>Price, low to high</option>
                  </Select>
                </Stack>
              ))}
            </Stack>

            <Heading as="h3" size="h5">
              Textarea
            </Heading>
            {/* Grows as you type, then scrolls; drag the corner to resize */}
            <Grid minItemWidth="16rem" gap="6">
              <div className="flex flex-col gap-2">
                <Label htmlFor="sample-message">Message</Label>
                <Textarea
                  id="sample-message"
                  name="message"
                  maxLength={500}
                  aria-describedby="sample-message-hint"
                />
                <p id="sample-message-hint" className="text-sm text-muted-foreground">
                  Up to 500 characters. The box grows as you type.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="sample-feedback">Feedback</Label>
                <Textarea
                  id="sample-feedback"
                  name="feedback"
                  defaultValue="ok"
                  aria-invalid
                  aria-describedby="sample-feedback-error"
                />
                <p
                  id="sample-feedback-error"
                  className="text-sm font-medium text-destructive-text"
                >
                  Tell us a little more: at least 20 characters
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="sample-notes" className="opacity-50">
                  Notes
                </Label>
                <Textarea
                  id="sample-notes"
                  name="notes"
                  defaultValue="Read only for now."
                  disabled
                />
              </div>
            </Grid>

            <Heading as="h3" size="h5">
              Select
            </Heading>
            {/* Native: the browser's own list opens, the phone picker on touch screens */}
            <Grid minItemWidth="16rem" gap="6">
              <div className="flex flex-col gap-2">
                <Label htmlFor="sample-country">Country</Label>
                <Select
                  id="sample-country"
                  name="country"
                  autoComplete="country"
                  defaultValue=""
                  aria-describedby="sample-country-hint"
                >
                  <option value="" disabled>
                    Choose a country
                  </option>
                  <option value="CA">Canada</option>
                  <option value="DE">Germany</option>
                  <option value="GB">United Kingdom</option>
                  <option value="US">United States</option>
                </Select>
                <p id="sample-country-hint" className="text-sm text-muted-foreground">
                  For shipping rates and taxes.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="sample-shirt-size">Shirt size</Label>
                <Select
                  id="sample-shirt-size"
                  name="shirt-size"
                  defaultValue="XXL"
                  aria-invalid
                  aria-describedby="sample-shirt-size-error"
                >
                  <option>S</option>
                  <option>M</option>
                  <option>L</option>
                  <option>XXL</option>
                </Select>
                <p
                  id="sample-shirt-size-error"
                  className="text-sm font-medium text-destructive-text"
                >
                  XXL is sold out: choose another size
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="sample-timezone">Time zone</Label>
                <Select id="sample-timezone" name="timezone" defaultValue="Europe/London">
                  <optgroup label="Europe">
                    <option value="Europe/London">London</option>
                    <option value="Europe/Paris">Paris</option>
                  </optgroup>
                  <optgroup label="Asia">
                    <option value="Asia/Dhaka">Dhaka</option>
                    <option value="Asia/Tokyo">Tokyo</option>
                  </optgroup>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="sample-currency" className="opacity-50">
                  Currency
                </Label>
                <Select id="sample-currency" name="currency" defaultValue="EUR" disabled>
                  <option value="EUR">Euro</option>
                  <option value="USD">US dollar</option>
                </Select>
              </div>
            </Grid>

            <Heading as="h3" size="h5">
              Checkbox, radio and switch
            </Heading>
            {/* Native inputs: a fieldset and legend name each group; labels toggle them */}
            <Grid minItemWidth="14rem" gap="8">
              <fieldset className="flex flex-col gap-3">
                <legend className="mb-3 text-sm font-medium">Email me about</legend>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="notify-orders"
                    name="notify"
                    value="orders"
                    defaultChecked
                  />
                  <Label htmlFor="notify-orders">Orders</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="notify-offers" name="notify" value="offers" />
                  <Label htmlFor="notify-offers">Offers</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="notify-news" name="notify" value="news" disabled />
                  <Label htmlFor="notify-news" className="opacity-50">
                    News (paused)
                  </Label>
                </div>
              </fieldset>

              <fieldset className="flex flex-col gap-3">
                <legend className="mb-3 text-sm font-medium">Delivery</legend>
                <div className="flex items-center gap-2">
                  <Radio
                    id="delivery-standard"
                    name="delivery"
                    value="standard"
                    defaultChecked
                  />
                  <Label htmlFor="delivery-standard">Standard</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Radio id="delivery-express" name="delivery" value="express" />
                  <Label htmlFor="delivery-express">Express</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Radio id="delivery-pickup" name="delivery" value="pickup" disabled />
                  <Label htmlFor="delivery-pickup" className="opacity-50">
                    Pickup (unavailable)
                  </Label>
                </div>
              </fieldset>

              <fieldset className="flex flex-col gap-3">
                <legend className="mb-3 text-sm font-medium">Settings</legend>
                <div className="flex items-center gap-2">
                  <Switch id="setting-wifi" name="wifi" defaultChecked />
                  <Label htmlFor="setting-wifi">Wi-Fi</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch id="setting-airplane" name="airplane" />
                  <Label htmlFor="setting-airplane">Airplane mode</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch id="setting-roaming" name="roaming" disabled />
                  <Label htmlFor="setting-roaming" className="opacity-50">
                    Roaming (locked)
                  </Label>
                </div>
              </fieldset>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="accept-terms"
                    name="terms"
                    required
                    aria-invalid
                    aria-describedby="accept-terms-error"
                  />
                  <Label htmlFor="accept-terms">I accept the terms</Label>
                </div>
                <p
                  id="accept-terms-error"
                  className="text-sm font-medium text-destructive-text"
                >
                  Accept the terms to continue
                </p>
              </div>
            </Grid>
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="breadcrumbs">
          <Stack gap="6">
            <Heading as="h2" size="h3" id="breadcrumbs">
              Breadcrumbs
            </Heading>

            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/demo">Demos</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbItem>
                  <BreadcrumbPage>Store</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <Breadcrumb aria-label="Breadcrumb with slashes">
              <BreadcrumbList separator="slash">
                <BreadcrumbItem>
                  <BreadcrumbLink href="/">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbItem>
                  <BreadcrumbEllipsis />
                </BreadcrumbItem>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/demo/cards">Card examples</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbItem>
                  <BreadcrumbPage>
                    A page title long enough to wrap onto the next line on a phone
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="icons">
          <Stack>
            <Heading as="h2" size="h3" id="icons">
              Icons
            </Heading>

            <Stack asChild direction="row" align="end" gap="6" wrap>
              <ul aria-label="Icon sizes">
                {iconSizes.map((size) => (
                  <Stack asChild key={size} align="center" gap="2">
                    <li>
                      <Icon as={Search} size={size} />
                      <Text variant="caption" className="font-mono">
                        {size}
                      </Text>
                    </li>
                  </Stack>
                ))}
              </ul>
            </Stack>

            <Text variant="small" className="text-muted-foreground">
              Without a size, icons follow their container: each button sets its own icon
              size.
            </Text>
            <Stack direction="row" align="center" gap="3" wrap>
              {buttonSizes.map((size) => (
                <Button key={size} size={size} variant="outline">
                  <Icon as={Plus} />
                  {size}
                </Button>
              ))}
            </Stack>

            <Stack direction="row" align="center" gap="6" wrap>
              <Text variant="small" as="span" className="flex items-center gap-2">
                <Icon as={LogoMark} size="lg" />
                Custom SVG icon
              </Text>
              <Text variant="small" as="span" className="flex items-center gap-2">
                <Icon as={Check} aria-label="Completed" className="text-success-text" />
                Labelled icon (announced as &ldquo;Completed&rdquo;)
              </Text>
            </Stack>
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="layout">
          <Stack>
            <Heading as="h2" size="h3" id="layout">
              Layout
            </Heading>

            <Text className="text-muted-foreground">
              Container sets the page width, Section the vertical rhythm, Stack and Grid
              the layout inside. Spacing is fluid, and the intrinsic grid picks its own
              column count: resize the window.
            </Text>

            <Heading as="h3" size="h5">
              Intrinsic grid
            </Heading>
            <Grid asChild minItemWidth="12rem" gap="3">
              <ul aria-label="Intrinsic grid">
                {["One", "Two", "Three", "Four", "Five", "Six"].map((item) => (
                  <li key={item} className={sampleClasses}>
                    {item}
                  </li>
                ))}
              </ul>
            </Grid>

            <Heading as="h3" size="h5">
              Fixed columns
            </Heading>
            <Grid columns="3" gap="3">
              <div className={sampleClasses}>1 / 3</div>
              <div className={sampleClasses}>2 / 3</div>
              <div className={sampleClasses}>3 / 3</div>
            </Grid>

            <Heading as="h3" size="h5">
              Stack
            </Heading>
            <Stack className="md:flex-row" gap="3">
              <div className={`${sampleClasses} md:flex-1`}>Column on mobile</div>
              <div className={`${sampleClasses} md:flex-1`}>Row from md</div>
            </Stack>
          </Stack>
        </Section>

        <Section spacing="sm" aria-labelledby="links">
          <Stack>
            <Heading as="h2" size="h3" id="links">
              Links
            </Heading>

            <Text>
              Inline links sit inside running text and stay underlined, so they are not
              identified by color alone: read about the{" "}
              <Link href="#typography">type scale</Link> or the{" "}
              <Link href="https://nextjs.org/docs">Next.js docs</Link>.
            </Text>

            <nav aria-label="Showcase sections">
              <Stack asChild direction="row" gap="6" wrap className="gap-y-2">
                <ul>
                  {sections.map((section) => (
                    <li key={section}>
                      <Link href={`#${section}`} variant="subtle" className="capitalize">
                        {section}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Stack>
            </nav>
          </Stack>
        </Section>
      </main>
    </Container>
  );
}
