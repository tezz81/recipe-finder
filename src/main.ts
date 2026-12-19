// Connects the rules in rules.ts to the page.
import "./style.css";
import { type Recipe, recipes } from "./recipes";
import { matchesSearch, resultMessage } from "./rules";

function find<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`The page is missing ${selector}`);
  return element;
}

// textContent shows text as plain text, so it can never run as code.
function create(tag: string, text = ""): HTMLElement {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function createList(tag: "ul" | "ol", lines: string[]): HTMLElement {
  const list = create(tag);
  list.append(...lines.map((line) => create("li", line)));
  return list;
}

/** A recipe's name, which opens to show the rest. */
function createRecipe(recipe: Recipe): HTMLElement {
  const details = create("details");
  details.append(
    create("summary", recipe.name),
    create("p", `Serves ${recipe.serves} · ${recipe.minutes} minutes`),
    create("h2", "Ingredients"),
    createList("ul", recipe.ingredients),
    create("h2", "Steps"),
    createList("ol", recipe.steps),
  );
  return details;
}

const search = find<HTMLInputElement>("#search");
const count = find<HTMLElement>("#count");
const items = recipes
  .toSorted((a, b) => a.name.localeCompare(b.name))
  .map((recipe) => ({ name: recipe.name, element: createRecipe(recipe) }));
find<HTMLElement>("#recipes").append(...items.map((item) => item.element));

function update() {
  let showing = 0;
  for (const { name, element } of items) {
    element.hidden = !matchesSearch(name, search.value);
    if (!element.hidden) showing += 1;
  }
  count.textContent = resultMessage(showing);
}

search.addEventListener("input", update);
update();
