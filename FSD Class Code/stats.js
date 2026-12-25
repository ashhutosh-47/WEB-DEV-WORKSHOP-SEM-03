import fs from "fs";

fs.stat("notes.txt", (err, stats) => {
    if(err) {
        console.log(err);
        return;
    }
    console.log("Information of notes.txt", stats);
    console.log("Size of the file:", stats.size, "Bytes");
    console.log("Creation time of the file:", stats.birthtime.toISOString());
    console.log("modification time of the file:", stats.mtime.toISOString());
    console.log("access time of the file:", stats.atime.toISOString());
    console.log("change time of the file:", stats.ctime.toISOString());
    


});