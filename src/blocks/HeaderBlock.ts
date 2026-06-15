import { IBlock } from "./BlockFactory";
import { HeaderData } from "../models/ResumeModel";

export class HeaderBlock implements IBlock {
  constructor(private data: HeaderData) {}

  render(): HTMLElement {
    const header = document.createElement("header");

    const name = document.createElement("h1");
    name.textContent = this.data.fullName;

    const title = document.createElement("div");
    title.className = "title";
    title.textContent = this.data.title;

    const contacts = document.createElement("div");
    contacts.className = "contacts";
    contacts.textContent = `${this.data.contacts.email} | ${this.data.contacts.phone} | ${this.data.contacts.location}`;

    header.append(name, title, contacts);
    return header;
  }
}
