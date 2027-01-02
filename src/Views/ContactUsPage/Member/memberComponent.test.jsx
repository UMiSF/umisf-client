import { render, screen } from "@testing-library/react";
import Member from "./memberComponent";

const baseDetails = {
  name: "Test Captain",
  tag: "Captain",
  phone: "+94 70 000 0000",
  image: "captain-male-2027-web.jpg",
};

test("hides social links that are empty or placeholders", () => {
  render(<Member details={{ ...baseDetails, email: "", facebook: "", linkedin: "#" }} />);

  expect(screen.getAllByRole("link")).toHaveLength(1);
  expect(screen.getByRole("link").getAttribute("href")).toBe("tel:+94700000000");
});

test("shows a mail link when an email is given", () => {
  render(<Member details={{ ...baseDetails, email: "captain@example.com" }} />);

  expect(screen.getByLabelText("Test Captain on Email").getAttribute("href")).toBe(
    "mailto:captain@example.com"
  );
});
