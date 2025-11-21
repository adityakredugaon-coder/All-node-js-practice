const mysqldb=require("mysql");
const dbconnection=mysqldb.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"edugaon"
});
dbconnection.connect((Error)=>{
    if (Error) {
        console.log("database not connect");
    }else{
        console.log("database connected successfully................")
    }
})

module.exports= dbconnection;





