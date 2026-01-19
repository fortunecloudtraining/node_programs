setTimeout(()=>{
    console.log("Task1");

    setTimeout(() => {
        console.log("task 2");

        setTimeout(()=>{
            console.log("task 3");
        },1000);
    },1000);
},1000);

//callbacks inside callbacks
//too many nested callbacks create callback hell