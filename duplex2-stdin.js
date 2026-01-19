const {Duplex} = require("stream");

const duplex = new Duplex({

      write(chunk,encoding,callback){
        console.log("You Typed : ", chunk.toString());
        callback(); //tell stream writing is done
    },
      read(size){
        this.push("Type Something.... \n");
        this.push(null); //end read
    }
});

//Read from Keyborad - write to duplex
process.stdin.pipe(duplex);

//Duplex output -> console
duplex.pipe(process.stdout);