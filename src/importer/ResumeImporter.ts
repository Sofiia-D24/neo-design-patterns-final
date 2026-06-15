import { AbstractImporter } from "./AbstractImporter";
import { ResumeModel } from "../models/ResumeModel";
import { BlockFactory, BlockType } from "../blocks/BlockFactory";

export class ResumeImporter extends AbstractImporter {
  protected validate(): void {
    const requiredBlocks = [
      "header",
      "summary",
      "experience",
      "education",
      "skills",
    ];
    for (const block of requiredBlocks) {
      if (!this.rawData[block]) {
        throw new Error(`Missing required block: ${block}`);
      }
    }
  }

  protected map(): void {
    this.model = this.rawData as ResumeModel;
  }

  protected render(): void {
    const container = document.getElementById("resume-content");
    if (!container) {
      throw new Error("Element #resume-content not found");
    }

    const blockTypes: BlockType[] = [
      "header",
      "summary",
      "experience",
      "education",
      "skills",
    ];

    for (const type of blockTypes) {
      const block = BlockFactory.createBlock(type, this.model);
      container.appendChild(block.render());
    }
  }
}
