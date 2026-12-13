import { readFile } from "node:fs/promises";
import { join } from "node:path";

const readData = async () => {
  const dbPath = join(process.cwd(), "src", "lib", "products", "db.json");
  const fileContent = await readFile(dbPath, "utf-8");
  return JSON.parse(fileContent);
};
export default readData;
