import { fireEvent, render, screen } from "@testing-library/react";
import RegisterMenu from "./RegisterMenu";
import { REGISTRATION_FORMS } from "../../constants/registrations";

test("keeps the registration forms hidden until Register is clicked", () => {
  render(<RegisterMenu />);

  expect(screen.queryByRole("menuitem")).toBeNull();
});

test("links to every registration form in a new tab when opened", () => {
  render(<RegisterMenu />);

  fireEvent.click(screen.getByRole("button", { name: "Register" }));

  const links = screen.getAllByRole("menuitem");
  expect(links.map((link) => link.getAttribute("href"))).toEqual(
    Object.values(REGISTRATION_FORMS).map(({ url }) => url)
  );
  links.forEach((link) => expect(link.getAttribute("target")).toBe("_blank"));
});
