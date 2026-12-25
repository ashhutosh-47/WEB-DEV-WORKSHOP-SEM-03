const fs=require("fs")
fs.writeSync("notes.txt","hello node.js")
const data=fs.readFilessync("notes.txt","utf8")
console.log("Read data:", data);
fs.appendFileSync()