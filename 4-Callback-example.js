const { Console } = require("console");

function hello(name,callback){
    console.log("Hello" + name);
    callback();
}
function message(){
    console.log("Welcome to Pune");
}
hello("Asif", message);

//function passed argument
// Exctute after main function