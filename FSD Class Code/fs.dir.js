import fs from "fs";

// Create directory
fs.mkdir("./my folder", (err) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log("Directory created successfully");

    // Create file inside directory
    fs.writeFile("./my folder/script.js", "Hello World", (err) => {
        if (err) {
            console.log(err);
            return;
        }

        console.log("File created successfully");

        // Read directory
        fs.readdir("./my folder", (err, files) => {
            if (err) {
                console.log(err);
                return;
            }

            console.log("Files:", files);
        });
    });
});