import { IBlock } from "./BlockFactory";
import { SkillsData } from "../models/ResumeModel";

export class SkillsBlock implements IBlock {
  constructor(private data: SkillsData) {}

  render(): HTMLElement {
    const section = document.createElement("section");
    section.className = "skills";

    const heading = document.createElement("h2");
    heading.textContent = "Навички";
    section.appendChild(heading);

    const groups: [string, string[]][] = [
      ["Core", this.data.core],
      ["Tools", this.data.tools],
      ["Languages", this.data.languages],
    ];

    for (const [label, items] of groups) {
      const groupTitle = document.createElement("h3");
      groupTitle.textContent = label;
      section.appendChild(groupTitle);

      const list = document.createElement("ul");
      for (const skill of items) {
        const li = document.createElement("li");
        li.textContent = skill;
        list.appendChild(li);
      }
      section.appendChild(list);
    }

    return section;
  }
}
