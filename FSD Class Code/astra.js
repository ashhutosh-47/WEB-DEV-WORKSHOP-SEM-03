const fs=require('fs')

fs.watch("notes.txt",  (eventType, filename)=>{
     console.log("EVENT:",eventype)
     console.log("filename",filename)
})



