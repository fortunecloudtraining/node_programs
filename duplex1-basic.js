const {Duplex} = require("stream");

const duplex = new Duplex({

    write(chunk,encoding,callback){
        console.log("Writing ", chunk.toString());
        callback(); //tell stream writing is done
    },
    //chuunk incoming data (Buffer)
    //encoding data format
    //callback - for work completetion
    read(size){
        this.push("Hello From Duplex Stream \n");
        this.push(null); //end read
    }

});
//write data into duplex
duplex.write("Hello its From Write");
duplex.write("Hello its From 2nd Write");

//Read data from duplex
duplex.pipe(process.stdout);