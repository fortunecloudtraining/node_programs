function doTask(){
    return new Promise(resolve => {
        setTimeout(()=>{
            resolve("Task finsihed")
        },2000);
    });
}

async function runTask(){
    const result = await doTask();
    console.log(result);
}
runTask();
//await waits for promise
//code looks syncronus
//still non-bloacking