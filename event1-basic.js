const EventEmitter = require("events"); // bell sysyem

const bell = new EventEmitter(); // install bell

bell.on("ring",()=>{  //when bell ring
    console.log("Door Opened");

});
 
bell.emit("ring"); //press bell