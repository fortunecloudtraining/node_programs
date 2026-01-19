console.log("Welcome to Node Js");
console.log("Hello its Anand");

console.log("Directory Name :", __dirname);

console.log("File Name :", __filename);
console.log("Node Version :" , process.version);
console.log("Platform : ", process.platform);

const os = require("os");

console.log("Os name :", os.type());
console.log("Platform : ",os.platform());
console.log("Total Memory : ",os.totalmem());