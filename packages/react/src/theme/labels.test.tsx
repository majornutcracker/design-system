import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Alert } from "../components/Alert/Alert";
import { TextField } from "../components/Field/TextField";
import { Tag } from "../components/Tag/Tag";
import { ThemeProvider } from "./ThemeProvider";

it("translates every component, and the prop of one still wins", () => {
  render(
    <ThemeProvider labels={{ close: "Cerrar", remove: "Quitar {name}" }}>
      <ThemeProvider labels={{ optional: "(opcional)" }}>
        <Alert onClose={() => {}}>One</Alert>
        <Alert onClose={() => {}} closeLabel="Entendido">
          Two
        </Alert>
        <Tag onRemove={() => {}}>$& Co</Tag>
        <TextField label="Nota" optional />
      </ThemeProvider>
    </ThemeProvider>,
  );

  for (const name of ["Cerrar", "Entendido", "Quitar $& Co"]) {
    expect(screen.getByRole("button", { name })).toBeInTheDocument();
  }
  expect(screen.getByLabelText("Nota (opcional)")).toBeInTheDocument();
});
