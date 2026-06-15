import { ResumeImporter } from "../importer/ResumeImporter";

export class ResumePage {
  static async init(jsonPath: string): Promise<void> {
    const importer = new ResumeImporter();
    await importer.import(jsonPath);
  }
}
