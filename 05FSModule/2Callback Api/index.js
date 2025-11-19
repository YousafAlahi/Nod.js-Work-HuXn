
import { error } from "console";
import * as fs from "fs";


// fs.mkdir("c://Pak//One", (error) => {
//     if (error) throw error ;
//     console.log("Directory Created ....");
// });

fs.mkdir("c://Paki", function(error){
    if(error) throw error;
    console.log("Directory are created");
})