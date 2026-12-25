import fs from "fs";
setTimeout(()=>{
    console.log("setime out");
         fs.readFile("intro.txt","utf8",(err,data)=>{
            console.log("File data read completed");
            setInterval(() => { 
            console.log("set immediate");

            });
        });
         });