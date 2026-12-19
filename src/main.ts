// Connects the rules in rules.ts to the page.
import "./style.css";
import { greeting } from "./rules";

function find<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`The page is missing ${selector}`);
  return element;
}

// textContent shows text as plain text, so it can never run as code.
find<HTMLElement>("#greeting").textContent = greeting(new Date().getHours());
