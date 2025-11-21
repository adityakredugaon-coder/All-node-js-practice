const dbStudent=require("./Db_student");
const exp=require("express");
const app=exp();
app.use(exp.json());

app.get("/getdata",(req,res)=>{
    dbStudent.query("select * from Students",(error,result)=>{
        res.status(200).json({
            Message:"Students data Fetch Successfully............",
            data:result
        })
    })
})

app.listen(3000,(error))




