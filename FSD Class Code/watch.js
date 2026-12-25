import fs from 'fs';

const watcher = fs.watch("notes.txt", (eventType, filename) => {
    console.log("Event:", eventType);
    console.log("File:", filename);
    console.log("File changed");
});

setTimeout(() => {
    watcher.close();
    console.log("File watching closed");
}, 5000);