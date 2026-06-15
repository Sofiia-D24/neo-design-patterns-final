import { IBlock } from "./BlockFactory";
import { EducationItem } from "../models/ResumeModel";

export class EducationBlock implements IBlock {
  constructor(private data: EducationItem[]) {}

  render(): HTMLElement {
    const section = document.createElement("section");

    const heading = document.createElement("h2");
    heading.textContent = "Освіта";
    section.appendChild(heading);

    for (const item of this.data) {
      const itemDiv = document.createElement("div");
      itemDiv.className = "experience-item";

      const institution = document.createElement("h3");
      institution.textContent = `${item.degree}, ${item.field} — ${item.institution}`;

      const period = document.createElement("div");
      period.className = "period";
      period.textContent = item.graduation;

      itemDiv.append(institution, period);
      section.appendChild(itemDiv);
    }

    return section;
  }
}
