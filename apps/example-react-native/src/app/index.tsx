import type { ThemeMode } from "@majornutcracker/design-system-core";
import {
  Accordion,
  AccordionItem,
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  CORE_VERSION,
  Dialog,
  EmptyState,
  IconButton,
  List,
  ListItem,
  Logo,
  Progress,
  Radio,
  RadioGroup,
  Skeleton,
  Spinner,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Tag,
  Text,
  TextField,
  ThemeProvider,
  ToastProvider,
  useTheme,
  useToast,
  VERSION,
  type ThemeFonts,
} from "@majornutcracker/design-system-react-native";
import { StatusBar } from "expo-status-bar";
import { useState, type ReactNode } from "react";
import { ScrollView, useColorScheme, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ArrowRightIcon, FolderIcon, PlusIcon, SearchIcon } from "@/icons";

const fonts: ThemeFonts = {
  display: "Sora_600SemiBold",
  regular: "DMSans_400Regular",
  medium: "DMSans_500Medium",
};

export default function HomeScreen() {
  const system: ThemeMode = useColorScheme() === "dark" ? "dark" : "light";
  const [chosen, setChosen] = useState<ThemeMode>();
  const mode = chosen ?? system;
  const { bottom } = useSafeAreaInsets();

  return (
    <ThemeProvider mode={mode} fonts={fonts}>
      <StatusBar style={mode === "dark" ? "light" : "dark"} />
      <ToastProvider bottomInset={bottom}>
        <Catalog
          onToggleMode={() => setChosen(mode === "dark" ? "light" : "dark")}
        />
      </ToastProvider>
    </ThemeProvider>
  );
}

function Catalog({ onToggleMode }: { onToggleMode: () => void }) {
  const { color, spacing } = useTheme();
  const { top, bottom } = useSafeAreaInsets();

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      style={{ backgroundColor: color.bg }}
      contentContainerStyle={{
        gap: spacing[12],
        paddingHorizontal: spacing[4],
        paddingTop: top + spacing[8],
        paddingBottom: bottom + spacing[16],
      }}
    >
      <View style={{ gap: spacing[4] }}>
        <Logo />
        <Text variant="display">Clear by default</Text>
        <Text variant="bodyLg" tone="secondary">
          White, void and one violet accent. Every component, in light and dark.
        </Text>
        <Text variant="code" tone="tertiary">
          {`react-native ${VERSION} · core ${CORE_VERSION}`}
        </Text>
        <Button variant="secondary" size="lg" onPress={onToggleMode}>
          Change the theme
        </Button>
      </View>

      <Logos />
      <Buttons />
      <Forms />
      <SmallPieces />
      <Views />
      <Feedback />
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  const { color, spacing } = useTheme();

  return (
    <View
      style={{
        gap: spacing[6],
        paddingTop: spacing[6],
        borderTopWidth: 1,
        borderTopColor: color.border,
      }}
    >
      <Text variant="headingLg">{title}</Text>
      {children}
    </View>
  );
}

function Row({ children }: { children: ReactNode }) {
  const { spacing } = useTheme();

  return (
    <View
      style={{
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        gap: spacing[3],
      }}
    >
      {children}
    </View>
  );
}

function Logos() {
  return (
    <Section title="Logo">
      <Row>
        <Logo tone="mono" />
        <Logo variant="isotype" width={56} />
        <Logo variant="isotype" tone="mono" width={56} />
      </Row>
      <Row>
        <Logo variant="tagline" />
        <Logo variant="poweredBy" />
        <Logo variant="poweredBy" tone="mono" />
      </Row>
    </Section>
  );
}

function Buttons() {
  const [saving, setSaving] = useState(false);

  return (
    <Section title="Buttons">
      <Row>
        <Button>Primary</Button>
        <Button variant="accent">Accent</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
        <Button disabled>Disabled</Button>
      </Row>
      <Row>
        <Button size="sm">Small</Button>
        <Button>Medium</Button>
        <Button size="lg">Large</Button>
      </Row>
      <Row>
        <Button startIcon={PlusIcon}>New project</Button>
        <Button
          variant="secondary"
          loading={saving}
          onPress={() => {
            setSaving(true);
            setTimeout(() => setSaving(false), 2000);
          }}
        >
          {saving ? "Saving" : "Save"}
        </Button>
        <IconButton label="Search" icon={SearchIcon} variant="secondary" />
      </Row>
      <Button variant="accent" size="lg" endIcon={ArrowRightIcon}>
        Tell us your problem
      </Button>
    </Section>
  );
}

function Forms() {
  const { spacing } = useTheme();
  const [email, setEmail] = useState("ana@");
  const [editing, setEditing] = useState(false);
  const invalid = !editing && !/^\S+@\S+\.\S+$/.test(email);

  return (
    <Section title="Forms">
      <TextField label="Name" placeholder="Your name" />
      <TextField
        label="Email"
        value={email}
        onChangeText={setEmail}
        onFocus={() => setEditing(true)}
        onBlur={() => setEditing(false)}
        keyboardType="email-address"
        autoCapitalize="none"
        help="We only use it to answer you."
        error={invalid ? "Add the domain, for example company.com." : null}
      />
      <TextField
        label="Search"
        placeholder="Search projects"
        startIcon={SearchIcon}
      />
      <TextField
        label="Message"
        optional
        multiline
        placeholder="Tell us which problem you want to solve"
      />
      <TextField label="Disabled" value="Not editable" disabled />
      <View>
        <Checkbox
          label="Email notices"
          help="When the status of a project changes."
          defaultChecked
        />
        <Checkbox label="Some selected" indeterminate />
        <Checkbox label="Disabled" disabled />
      </View>
      <RadioGroup label="Plan" defaultValue="month">
        <Radio value="month" label="Monthly" help="Cancel anytime." />
        <Radio value="year" label="Yearly" />
      </RadioGroup>
      <View style={{ gap: spacing[1] }}>
        <Switch label="Notifications" defaultChecked />
        <Switch label="Weekly summary" />
      </View>
    </Section>
  );
}

function SmallPieces() {
  const { spacing } = useTheme();
  const [tags, setTags] = useState(["React Native", "Design", "2026"]);

  return (
    <Section title="Badges, tags and cards">
      <Row>
        <Badge>Draft</Badge>
        <Badge tone="accent">New</Badge>
        <Badge tone="solid">{3}</Badge>
        <Badge tone="success">Published</Badge>
        <Badge tone="warning">Pending</Badge>
        <Badge tone="danger">Failed</Badge>
      </Row>
      <Row>
        {tags.map((tag) => (
          <Tag
            key={tag}
            onRemove={() => setTags(tags.filter((other) => other !== tag))}
          >
            {tag}
          </Tag>
        ))}
      </Row>
      <Row>
        <Avatar name="Ada Lovelace" size="sm" />
        <Avatar name="Ada Lovelace" />
        <Avatar name="Ada Lovelace" size="lg" />
        <Avatar name="Majornutcracker" soft />
      </Row>
      <View style={{ gap: spacing[4] }}>
        <Card>
          <Text variant="headingSm">Outline</Text>
          <Text variant="bodySm" tone="secondary">
            A thin line is enough to group what belongs together.
          </Text>
        </Card>
        <Card variant="quiet">
          <Text variant="headingSm">Quiet</Text>
          <Text variant="bodySm" tone="secondary">
            For supporting content.
          </Text>
        </Card>
        <Card variant="inverse">
          <Text variant="headingSm" tone="inverse">
            Inverse
          </Text>
          <Text variant="bodySm" tone="inverse">
            One per screen at most.
          </Text>
        </Card>
      </View>
    </Section>
  );
}

function Views() {
  return (
    <Section title="Tabs, list and accordion">
      <View>
        <Tabs defaultValue="summary">
          <TabList label="Project">
            <Tab value="summary">Summary</Tab>
            <Tab value="design">Design</Tab>
            <Tab value="code">Code</Tab>
            <Tab value="history" disabled>
              History
            </Tab>
          </TabList>
          <TabPanel value="summary">
            <Text>What the project is about.</Text>
          </TabPanel>
          <TabPanel value="design">
            <Text>How it looks.</Text>
          </TabPanel>
          <TabPanel value="code">
            <Text>How it works.</Text>
          </TabPanel>
        </Tabs>
      </View>
      <List>
        <ListItem icon={FolderIcon} meta="12 files" onPress={() => {}}>
          Brand
        </ListItem>
        <ListItem icon={FolderIcon} meta="8 files">
          Documentation
        </ListItem>
      </List>
      <Accordion>
        <AccordionItem title="How does a project start?" defaultOpen>
          By understanding the problem: what happens today and who it affects.
        </AccordionItem>
        <AccordionItem title="What do you deliver?">
          A useful, clear solution, ready to use and documented.
        </AccordionItem>
      </Accordion>
    </Section>
  );
}

function Feedback() {
  const { spacing } = useTheme();
  const toast = useToast();
  const [confirming, setConfirming] = useState(false);

  return (
    <Section title="Feedback">
      <View style={{ gap: spacing[3] }}>
        <Alert title="There is a new version">
          Update when it suits you; nothing stops working.
        </Alert>
        <Alert tone="success" title="Message sent">
          We will answer to the email you gave us.
        </Alert>
        <Alert tone="warning" title="You have unsaved changes">
          They are lost if you leave now.
        </Alert>
        <Alert tone="danger" title="We could not send the message">
          Check your connection and try again.
        </Alert>
      </View>
      <Row>
        <Button
          variant="secondary"
          onPress={() =>
            toast.show({
              message: "Project archived",
              action: { label: "Undo", onPress: () => {} },
            })
          }
        >
          Show a toast
        </Button>
        <Button variant="secondary" onPress={() => setConfirming(true)}>
          Open a dialog
        </Button>
        <Spinner />
        <Spinner size="lg" />
      </Row>
      <Progress label="Uploading files" value={64} />
      <View style={{ gap: spacing[3] }}>
        <Skeleton width="40%" height={24} />
        <Skeleton />
        <Skeleton width="80%" />
      </View>
      <EmptyState
        icon={FolderIcon}
        title="No projects yet"
        action={<Button startIcon={PlusIcon}>New project</Button>}
      >
        Create the first one and it will show up here.
      </EmptyState>
      <Dialog
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Delete this project"
        actions={
          <>
            <Button
              size="lg"
              variant="secondary"
              onPress={() => setConfirming(false)}
            >
              Cancel
            </Button>
            <Button
              size="lg"
              variant="danger"
              onPress={() => setConfirming(false)}
            >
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
