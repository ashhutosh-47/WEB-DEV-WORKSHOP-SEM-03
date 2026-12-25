import fs from "fs"

function sizeChecker(filename){
    const stats=fs.statSync(filename)
    const limit=2*1024*1024

    if(stats.size>limit){
        console.log("file should be less than 2 pm");
    }
    else{
        console.log("file has been added");
    }
}


const sizeChecker=() =>



    ()=>{
        console.log("hello")
        
    }