import { writeFile } from "node:fs";
import { join } from "node:path";

const writeData = (dataArray) => {
  if (!dataArray) throw new Error("got nothing to write!");

  const dbPath = join(process.cwd(), "src", "lib", "products", "db.json");
  const jsonData = JSON.stringify(dataArray);
  
  return new Promise(async (resolve, reject) => {
    writeFile(dbPath, jsonData, (err) => {
      if (err) {
        reject(err);
      } else {
        resolve({ success: true });
      }
    });
  });
};

export default writeData;
