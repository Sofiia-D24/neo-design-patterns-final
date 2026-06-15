import { IBlock } from "./BlockFactory";
import { SummaryData } from "../models/ResumeModel";

export class SummaryBlock implements IBlock {
  constructor(private data: SummaryData) {}

  render(): HTMLElement {
    const section = document.createElement("section");

    const heading = document.createElement("h2");
    heading.textContent = "Про мене";

    const text = document.createElement("p");
    text.textContent = this.data.text;

    section.append(heading, text);
    return section;
  }
}
