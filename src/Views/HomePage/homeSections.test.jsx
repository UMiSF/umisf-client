import { fireEvent, render, screen } from "@testing-library/react";
import Events from "./Events/Events";
import Voices from "./Voices/Voices";
import { REGISTRATION_FORMS } from "../../constants/registrations";
import { COMMITTEE_MESSAGES } from "../../constants/committeeMessages";

test("each event card links to its own registration form", () => {
  render(<Events />);

  const hrefs = screen.getAllByRole("link").map((link) => link.getAttribute("href"));

  expect([...hrefs].sort()).toEqual(
    Object.values(REGISTRATION_FORMS)
      .map(({ url }) => url)
      .sort()
  );
});

test("choosing a captain shows that captain's words", () => {
  render(<Voices />);
  const captain = COMMITTEE_MESSAGES[3];

  fireEvent.click(screen.getByLabelText(`Read ${captain.name}’s message`));

  expect(screen.getByText(`“${captain.excerpt}”`)).toBeTruthy();
});

test("homepage excerpts are quoted word for word from the full messages", () => {
  COMMITTEE_MESSAGES.forEach(({ message, excerpt }) => expect(message).toContain(excerpt));
});
