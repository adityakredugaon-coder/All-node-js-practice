const dbstudent=require("mysql");
const  dbconection=dbstudent.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"student_db"
});
dbconection.connect((error)=>{
    if (error) {
        console.log("database not connected"); 
    }else{
        console.log("database connected  successfully");
    }
})

module.exports=dbconection;
