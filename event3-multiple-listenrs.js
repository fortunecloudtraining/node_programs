const EventEmitter = require("events"); 

const emmiter = new EventEmitter();

//first listener
emmiter.on("order",()=>{
    console.log("Order Recived");
});

//second lisnter
emmiter.on("order",()=>{
    console.log("Preparing Food");
});
//third listner
emmiter.on("order",()=>{
    console.log("Order Servred");
});

emmiter.emit("order");