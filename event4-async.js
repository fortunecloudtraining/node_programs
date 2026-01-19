const EventEmitter = require("events"); 

const emmiter = new EventEmitter();

emmiter.on("payment",() => {
    console.log("Payment Succuessful");
});

setTimeout(()=>{
    emmiter.emit("payment");
},3000);