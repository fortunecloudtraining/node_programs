const EventEmitter = require("events"); 

const emmiter = new EventEmitter();

//listner accept data
emmiter.on("welcome",(name) =>{
    console.log("Welcome",name);
});
emmiter.emit("welcome","Anand");

