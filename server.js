const http = require("http");

const server = http.createServer((req,res) => {
    res.writeHead(200, {"Content-type" : "text/plain"});
    res.write("Hello From node Server hdhddhddsjhsdh ");
    res.end();
});
server.listen(3000,()=>{
    console.log("Server Running at http://localhost:3000");
});
