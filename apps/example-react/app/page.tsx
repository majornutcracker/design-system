"use client";

import { useState, type ReactNode } from "react";
import { brand, type ThemeMode } from "@majornutcracker/design-system-core";
import {
  Accordion,
  AccordionItem,
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Breadcrumbs,
  Button,
  ButtonLink,
  Card,
  CardLink,
  Checkbox,
  CORE_VERSION,
  Dialog,
  EmptyState,
  IconButton,
  Link,
  List,
  ListItem,
  Logo,
  Menu,
  MenuItem,
  MenuSeparator,
  NavBar,
  NavLink,
  Pagination,
  Progress,
  Radio,
  RadioGroup,
  Select,
  Skeleton,
  Spinner,
  Switch,
  Tab,
  Table,
  TableCell,
  TableHeaderCell,
  TabList,
  TabPanel,
  Tabs,
  Tag,
  Text,
  TextArea,
  TextField,
  ThemeProvider,
  ToastProvider,
  Tooltip,
  useToast,
  VERSION,
} from "@majornutcracker/design-system-react";
import {
  ArrowRightIcon,
  CopyIcon,
  DotsIcon,
  FolderIcon,
  PlusIcon,
  SearchIcon,
} from "./icons";

export default function HomePage() {
  const [mode, setMode] = useState<ThemeMode>("light");

  return (
    <ThemeProvider mode={mode} className="page">
      <ToastProvider>
        <NavBar
          brand={<Logo variant="isotype" />}
          action={
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setMode(mode === "light" ? "dark" : "light")}
            >
              {mode === "light" ? "Dark" : "Light"}
            </Button>
          }
        >
          <NavLink href="#foundations" current>
            Foundations
          </NavLink>
          <NavLink href="#forms">Forms</NavLink>
          <NavLink href="#feedback">Feedback</NavLink>
        </NavBar>

        <main>
          <header className="hero">
            <Text variant="display">Clear by default</Text>
            <Text variant="bodyLg" tone="secondary">
              White, void and one violet accent. Every component of
              @majornutcracker/design-system-react, in light and dark.
            </Text>
            <div className="row">
              <ButtonLink href="#forms" variant="accent" size="lg">
                See the components
              </ButtonLink>
              <ButtonLink
                href="https://github.com/majornutcracker/design-system"
                variant="ghost"
                size="lg"
                endIcon={<ArrowRightIcon />}
              >
                Source
              </ButtonLink>
            </div>
            <Text variant="code" tone="tertiary">
              react {VERSION} · core {CORE_VERSION}
            </Text>
          </header>

          <Logos />
          <Foundations />
          <Actions />
          <Forms />
          <SmallPieces />
          <Navigation />
          <Feedback />
          <Overlays />
          <Data />
        </main>
        <footer className="footer">
          <Logo variant="poweredBy" tone="mono" />
          <div className="row">
            <Link quiet href={brand.urls.developers}>
              Developers
            </Link>
            <Link quiet href={brand.urls.github}>
              GitHub
            </Link>
            <Link quiet href={`mailto:${brand.emails.contact}`}>
              Contact
            </Link>
          </div>
        </footer>
      </ToastProvider>
    </ThemeProvider>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="section">
      <Text variant="headingLg">{title}</Text>
      {children}
    </section>
  );
}

const swatches = [
  "bg",
  "surface",
  "surface-hover",
  "border",
  "border-control",
  "text",
  "accent",
  "accent-fill",
  "accent-subtle",
];

function Foundations() {
  return (
    <Section id="foundations" title="Foundations">
      <div className="grid">
        {swatches.map((name) => (
          <div key={name} className="stack">
            <div
              className="swatch"
              style={{ background: `var(--mn-${name})` }}
            />
            <Text variant="code">--mn-{name}</Text>
          </div>
        ))}
      </div>
      <div className="stack">
        <Text variant="headingXl" as="p">
          Heading XL
        </Text>
        <Text variant="headingLg" as="p">
          Heading LG
        </Text>
        <Text variant="headingMd" as="p">
          Heading MD
        </Text>
        <Text variant="headingSm" as="p">
          Heading SM
        </Text>
        <Text variant="bodyLg">Body LG, for introductions.</Text>
        <Text>
          Body, for almost everything, with a <Link href="#actions">link</Link>.
        </Text>
        <Text variant="bodySm" tone="secondary">
          Body SM, for secondary text.
        </Text>
        <Text variant="caption" tone="tertiary">
          Caption
        </Text>
      </div>
    </Section>
  );
}

function Actions() {
  const [saving, setSaving] = useState(false);

  return (
    <Section id="actions" title="Buttons">
      {([false, true] as const).map((disabled) => (
        <div key={String(disabled)} className="row">
          <Button disabled={disabled}>Primary</Button>
          <Button variant="accent" disabled={disabled}>
            Accent
          </Button>
          <Button variant="secondary" disabled={disabled}>
            Secondary
          </Button>
          <Button variant="ghost" disabled={disabled}>
            Ghost
          </Button>
          <Button variant="danger" disabled={disabled}>
            Danger
          </Button>
        </div>
      ))}
      <div className="row">
        <Button size="sm">Small</Button>
        <Button>Medium</Button>
        <Button size="lg">Large</Button>
        <Button startIcon={<PlusIcon />}>New project</Button>
        <Button
          variant="secondary"
          loading={saving}
          onClick={() => {
            setSaving(true);
            setTimeout(() => setSaving(false), 2000);
          }}
        >
          {saving ? "Saving" : "Save"}
        </Button>
        <Tooltip content="Search">
          <IconButton label="Search" variant="secondary">
            <SearchIcon />
          </IconButton>
        </Tooltip>
      </div>
    </Section>
  );
}

function Forms() {
  const [email, setEmail] = useState("ana@");
  const [touched, setTouched] = useState(true);
  const invalid = touched && !/^\S+@\S+\.\S+$/.test(email);

  return (
    <Section id="forms" title="Forms">
      <div className="grid">
        <TextField label="Name" placeholder="Your name" />
        <TextField
          label="Email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onFocus={() => setTouched(false)}
          onBlur={() => setTouched(true)}
          help="We only use it to answer you."
          error={invalid && "Add the domain, for example company.com."}
        />
        <Select label="Project type">
          <option>Website</option>
          <option>Mobile app</option>
          <option>Design system</option>
        </Select>
        <TextField
          label="Search"
          type="search"
          placeholder="Search projects"
          startIcon={<SearchIcon />}
        />
        <TextField label="Small" size="sm" placeholder="Filter" />
        <TextField label="Disabled" defaultValue="Not editable" disabled />
      </div>
      <TextArea
        label="Message"
        optional
        placeholder="Tell us which problem you want to solve"
      />
      <div className="grid">
        <div className="stack">
          <Checkbox
            label="Email notices"
            help="When the status of a project changes."
            defaultChecked
          />
          <Checkbox label="Some selected" indeterminate />
          <Checkbox label="Disabled" disabled />
          <Checkbox label="Checked and disabled" disabled defaultChecked />
        </div>
        <RadioGroup label="Plan" defaultValue="month">
          <Radio value="month" label="Monthly" help="Cancel anytime." />
          <Radio value="year" label="Yearly" />
          <Radio value="custom" label="Custom" disabled />
        </RadioGroup>
        <div className="stack">
          <Switch label="Notifications" defaultChecked />
          <Switch label="Weekly summary" />
          <Switch label="Disabled" disabled />
        </div>
      </div>
    </Section>
  );
}

function Logos() {
  return (
    <Section id="logos" title="Logo">
      <div className="row">
        <Logo />
        <Logo tone="mono" />
        <Logo variant="isotype" width={56} />
        <Logo variant="isotype" tone="mono" width={56} />
      </div>
      <div className="row">
        <Logo variant="tagline" />
        <Logo variant="poweredBy" />
        <Logo variant="poweredBy" tone="mono" />
      </div>
    </Section>
  );
}

function SmallPieces() {
  const [tags, setTags] = useState(["React Native", "Design", "2026"]);

  return (
    <Section id="pieces" title="Badges, tags, avatars and cards">
      <div className="row">
        <Badge>Draft</Badge>
        <Badge tone="accent">New</Badge>
        <Badge tone="solid">3</Badge>
        <Badge tone="success">Published</Badge>
        <Badge tone="warning">Pending</Badge>
        <Badge tone="danger">Failed</Badge>
      </div>
      <div className="row">
        {tags.map((tag) => (
          <Tag
            key={tag}
            onRemove={() => setTags(tags.filter((other) => other !== tag))}
          >
            {tag}
          </Tag>
        ))}
        <Avatar name="Ada Lovelace" size="sm" />
        <Avatar name="Ada Lovelace" />
        <Avatar name="Ada Lovelace" size="lg" />
        <Avatar name="Majornutcracker" soft />
      </div>
      <div className="grid">
        <Card>
          <Text variant="headingSm" as="h3">
            Outline
          </Text>
          <Text variant="bodySm" tone="secondary">
            A thin line is enough to group what belongs together.
          </Text>
        </Card>
        <Card variant="quiet">
          <Text variant="headingSm" as="h3">
            Quiet
          </Text>
          <Text variant="bodySm" tone="secondary">
            For supporting content.
          </Text>
        </Card>
        <Card variant="inverse">
          <Text variant="headingSm" as="h3">
            Inverse
          </Text>
          <Text variant="bodySm" tone="secondary">
            One per page at most.
          </Text>
        </Card>
        <CardLink href="#pieces">
          <Text variant="headingSm" as="h3">
            Linked
          </Text>
          <Text variant="bodySm" tone="secondary">
            The whole card is the link.
          </Text>
        </CardLink>
      </div>
    </Section>
  );
}

function Navigation() {
  const [page, setPage] = useState(5);

  return (
    <Section id="navigation" title="Navigation">
      <Breadcrumbs>
        <Breadcrumb href="#foundations">Documentation</Breadcrumb>
        <Breadcrumb href="#actions">Components</Breadcrumb>
        <Breadcrumb>Button</Breadcrumb>
      </Breadcrumbs>
      <div>
        <Tabs defaultValue="summary">
          <TabList label="Project">
            <Tab value="summary">Summary</Tab>
            <Tab value="design">Design</Tab>
            <Tab value="code">Code</Tab>
            <Tab value="history" disabled>
              History
            </Tab>
          </TabList>
          <TabPanel value="summary">What the project is about.</TabPanel>
          <TabPanel value="design">How it looks.</TabPanel>
          <TabPanel value="code">How it works.</TabPanel>
        </Tabs>
      </div>
      <Pagination page={page} pageCount={12} onPageChange={setPage} />
    </Section>
  );
}

function Feedback() {
  const toast = useToast();

  return (
    <Section id="feedback" title="Feedback">
      <div className="stack">
        <Alert title="There is a new version">
          Update when it suits you; nothing stops working.
        </Alert>
        <Alert tone="success" title="Message sent">
          We will answer to the email you gave us.
        </Alert>
        <Alert
          tone="warning"
          title="You have unsaved changes"
          action={
            <Button size="sm" variant="secondary">
              Save
            </Button>
          }
        >
          They are lost if you leave now.
        </Alert>
        <Alert tone="danger" title="We could not send the message">
          Check your connection and try again.
        </Alert>
      </div>
      <div className="row">
        <Button
          variant="secondary"
          onClick={() =>
            toast.show({
              message: "Project archived",
              action: { label: "Undo", onClick: () => {} },
            })
          }
        >
          Show a toast
        </Button>
        <Spinner />
        <Spinner size="lg" />
      </div>
      <Progress label="Uploading files" value={64} />
      <div className="grid">
        <div className="stack">
          <Skeleton width="40%" height={24} />
          <Skeleton />
          <Skeleton width="80%" />
        </div>
        <EmptyState
          icon={<FolderIcon />}
          title="No projects yet"
          titleAs="h3"
          action={<Button startIcon={<PlusIcon />}>New project</Button>}
        >
          Create the first one and it will show up here.
        </EmptyState>
      </div>
    </Section>
  );
}

function Overlays() {
  const [confirming, setConfirming] = useState(false);

  return (
    <Section id="overlays" title="Dialog, menu and tooltip">
      <div className="row">
        <Button variant="secondary" onClick={() => setConfirming(true)}>
          Delete project
        </Button>
        <Menu
          label="Project options"
          trigger={
            <IconButton label="More options" variant="secondary">
              <DotsIcon />
            </IconButton>
          }
        >
          <MenuItem>Edit</MenuItem>
          <MenuItem>Duplicate</MenuItem>
          <MenuItem disabled>Move</MenuItem>
          <MenuSeparator />
          <MenuItem tone="danger" onSelect={() => setConfirming(true)}>
            Delete
          </MenuItem>
        </Menu>
        <Tooltip content="Copy link">
          <IconButton label="Copy link" variant="secondary">
            <CopyIcon />
          </IconButton>
        </Tooltip>
      </div>
      <Dialog
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Delete this project"
        actions={
          <>
            <Button variant="secondary" onClick={() => setConfirming(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => setConfirming(false)}>
              Delete project
            </Button>
          </>
        }
      >
        Its files and comments are deleted too. This cannot be undone.
      </Dialog>
    </Section>
  );
}

const packages = [
  { name: "design-system-core", platform: "All" },
  { name: "design-system-react", platform: "Web" },
  { name: "design-system-react-native", platform: "iOS and Android" },
];

function Data() {
  return (
    <Section id="data" title="Table, list and accordion">
      <Table label="Packages">
        <thead>
          <tr>
            <TableHeaderCell>Package</TableHeaderCell>
            <TableHeaderCell>Status</TableHeaderCell>
            <TableHeaderCell>Platform</TableHeaderCell>
            <TableHeaderCell numeric>Version</TableHeaderCell>
          </tr>
        </thead>
        <tbody>
          {packages.map(({ name, platform }) => (
            <tr key={name}>
              <TableCell>{name}</TableCell>
              <TableCell>
                <Badge tone="success">Published</Badge>
              </TableCell>
              <TableCell>{platform}</TableCell>
              <TableCell numeric>{VERSION}</TableCell>
            </tr>
          ))}
        </tbody>
      </Table>
      <List>
        <ListItem icon={<FolderIcon />} meta="12 files">
          Brand
        </ListItem>
        <ListItem icon={<FolderIcon />} meta="8 files">
          Documentation
        </ListItem>
      </List>
      <Accordion>
        <AccordionItem title="How does a project start?" defaultOpen>
          By understanding the problem: what happens today, who it affects and
          what would change if it were solved.
        </AccordionItem>
        <AccordionItem title="What do you deliver?">
          A useful, clear solution, ready to use and documented.
        </AccordionItem>
      </Accordion>
    </Section>
  );
}
