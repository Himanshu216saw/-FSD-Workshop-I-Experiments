import express from "express";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const publicDirectory = path.join(path.dirname(fileURLToPath(import.meta.url)), "public");

async function servePage(fileName, response) {
  try {
    const content = await readFile(path.join(publicDirectory, fileName), "utf8");
    response.type("html").send(content);
  } catch (error) {
    console.error(`Unable to read ${fileName}:`, error);
    response.status(500).type("text").send("Unable to load page");
  }
}

app.get("/", (_request, response) => servePage("index.html", response));
app.get("/about", (_request, response) => servePage("about.html", response));
app.get("/contact", (_request, response) => servePage("contact.html", response));
app.use((_request, response) => response.status(404).type("text").send("Page not found"));

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => console.log(`Pages server running at http://localhost:${port}`));
