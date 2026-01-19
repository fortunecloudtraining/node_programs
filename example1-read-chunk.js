// const fs = require("fs");


// //create readbale stream ( 20 bytes per chunk);
// const readStream = fs.createReadStream("input.txt",{
//     highWaterMark: 20, //chunck size
//     encoding:"utf8"
// });
// console.log("Reading File in Chunks");


// // data event - chunck recieved
// readStream.on("data",(chunk) =>{
//     console.log("Chuynk Received");
//     console.log(chunk);
//     console.log("----------");
// });
// readStream.on("end",()=>{
//     console.log("File Reading  Completed..");
// });

const buf = Buffer.from("Hello");

console.log(buf);
console.log(buf.toString());