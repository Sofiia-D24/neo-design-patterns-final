import { IBlock } from "./BlockFactory";
import { ExperienceItem } from "../models/ResumeModel";
import { ProjectBlock } from "./ProjectBlock";

export class ExperienceBlock implements IBlock {
  constructor(private data: ExperienceItem[]) {}

  render(): HTMLElement {
    const section = document.createElement("section");

    const heading = document.createElement("h2");
    heading.textContent = "Досвід роботи";
    section.appendChild(heading);

    for (const item of this.data) {
      const itemDiv = document.createElement("div");
      itemDiv.className = "experience-item";

      const company = document.createElement("h3");
      company.textContent = `${item.position} — ${item.company}`;

      const period = document.createElement("div");
      period.className = "period";
      const endLabel = item.end === "now" ? "тепер" : item.end;
      period.textContent = `${item.start} — ${endLabel}`;

      itemDiv.append(company, period);

      for (const project of item.projects) {
        const projectBlock = new ProjectBlock(project);
        itemDiv.appendChild(projectBlock.render());
      }

      section.appendChild(itemDiv);
    }

    return section;
  }
}
