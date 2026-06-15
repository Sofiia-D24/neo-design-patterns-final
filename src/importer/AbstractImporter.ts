import { ResumeModel } from "../models/ResumeModel";

export abstract class AbstractImporter {
  protected rawData: any;
  protected model!: ResumeModel;

  async import(jsonPath: string): Promise<void> {
    const response = await fetch(jsonPath);
    this.rawData = await response.json();
    this.validate();
    this.map();
    this.render();
  }

  protected abstract validate(): void;
  protected abstract map(): void;
  protected abstract render(): void;
}
