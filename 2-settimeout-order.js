console.log("1");

setTimeout(()=>{
    console.log("2");
},0);

console.log("3");

//setTimeout goes to event loop
//call stacj finishes first
//call back runs later
//non blocking