import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { expect, it } from "vitest";
import { axeViolations } from "../test/axe";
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
  Dialog,
  EmptyState,
  IconButton,
  Link,
  List,
  ListItem,
  Logo,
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
} from ".";

const cases: Record<string, ReactElement> = {
  typography: (
    <div>
      <Text variant="display">Title</Text>
      <Text>
        Text with a <Link href="#a">link</Link>
      </Text>
    </div>
  ),
  buttons: (
    <div>
      <Button>Save</Button>
      <Button loading>Saving</Button>
      <Button disabled>Save</Button>
      <ButtonLink href="#a">See projects</ButtonLink>
      <IconButton label="Search">
        <svg />
      </IconButton>
    </div>
  ),
  fields: (
    <form>
      <TextField label="Name" help="As in your passport." />
      <TextField label="Email" error="Add the domain." />
      <TextArea label="Message" optional />
      <Select label="Type">
        <option>Website</option>
      </Select>
    </form>
  ),
  choices: (
    <form>
      <Checkbox label="Email notices" help="When a project changes." />
      <Checkbox label="All" indeterminate />
      <Switch label="Dark mode" />
      <RadioGroup label="Plan" defaultValue="month" error="Pick one.">
        <Radio value="month" label="Monthly" help="Cancel anytime." />
        <Radio value="year" label="Yearly" />
      </RadioGroup>
    </form>
  ),
  "small pieces": (
    <div>
      <Badge tone="success">Published</Badge>
      <Tag onRemove={() => {}}>Design</Tag>
      <Avatar name="Ada Lovelace" />
      <Avatar name="Ada Lovelace" src="ada.png" />
    </div>
  ),
  cards: (
    <div>
      <Card>One</Card>
      <CardLink href="#a">Two</CardLink>
    </div>
  ),
  feedback: (
    <div>
      <Alert title="New version">Update when it suits you.</Alert>
      <Alert tone="danger">It was not sent.</Alert>
      <Spinner />
      <Progress label="Uploading" value={64} />
      <Progress label="Uploading" value={64} hideLabel />
      <Skeleton />
      <EmptyState title="No projects yet" action={<Button>New</Button>}>
        Create the first one.
      </EmptyState>
    </div>
  ),
  navigation: (
    <div>
      <NavBar brand={<Logo variant="isotype" />}>
        <NavLink href="#a" current>
          Home
        </NavLink>
      </NavBar>
      <Breadcrumbs>
        <Breadcrumb href="#a">Docs</Breadcrumb>
        <Breadcrumb>Button</Breadcrumb>
      </Breadcrumbs>
      <Pagination page={5} pageCount={20} getHref={(page) => `#${page}`} />
      <Tabs defaultValue="a">
        <TabList label="Project">
          <Tab value="a">Summary</Tab>
          <Tab value="b">Code</Tab>
        </TabList>
        <TabPanel value="a">A</TabPanel>
        <TabPanel value="b">B</TabPanel>
      </Tabs>
    </div>
  ),
  data: (
    <div>
      <Table label="Packages">
        <thead>
          <tr>
            <TableHeaderCell>Package</TableHeaderCell>
            <TableHeaderCell numeric>Version</TableHeaderCell>
          </tr>
        </thead>
        <tbody>
          <tr>
            <TableCell>core</TableCell>
            <TableCell numeric>0.2.0</TableCell>
          </tr>
        </tbody>
      </Table>
      <List>
        <ListItem meta="12 files">Brand</ListItem>
      </List>
      <Accordion>
        <AccordionItem title="How does it start?" defaultOpen>
          By understanding the problem.
        </AccordionItem>
      </Accordion>
    </div>
  ),
  dialog: (
    <Dialog
      open
      onClose={() => {}}
      title="Delete this project"
      actions={<Button variant="danger">Delete project</Button>}
    >
      This cannot be undone.
    </Dialog>
  ),
};

it.each(Object.entries(cases))("%s has no axe violations", async (_, ui) => {
  const { container } = render(ui);

  expect(await axeViolations(container)).toEqual([]);
});
