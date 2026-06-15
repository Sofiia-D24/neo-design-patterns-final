import { IBlock } from "./BlockFactory";
import { ProjectData } from "../models/ResumeModel";
import { applyHighlight } from "../decorators/HighlightDecorator";

export class ProjectBlock implements IBlock {
  constructor(private data: ProjectData) {}

  render(): HTMLElement {
    const project = document.createElement("div");
    project.className = "project";

    const name = document.createElement("h4");
    name.textContent = this.data.name;

    const description = document.createElement("p");
    description.textContent = this.data.description;

    project.append(name, description);

    return applyHighlight(project, this.data.isRecent);
  }
}
