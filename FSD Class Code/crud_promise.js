import fs from "fs/promises";

async function readFileContent(filename) {
    const data = await fs.readFile(filename, "utf-8");
    console.log(data);
}

async function writeFileMethod(filename, content) {
    await fs.writeFile(filename, content);
}

async function main() {
    await writeFileMethod("notes.txt", "hello world");
    await readFileContent("notes.txt");
}

main();