const database=require("./database");
const exp=require("express");
const app=exp();
app.use(exp.json());

//  Patch data using get method ////////////////////////////

app.get("/getdata",(req,res)=>{
    database.query("select * from students",(error,result)=>{
        res.status(200).json({
            Message:"Students data get successfully",
            data:result
        })
    
    })
});

// Fetch Student data by id using get method/////////////////////

// app.get("/getdata/:id",(req,res)=>{
//     const id=Number(req.params.name);
//     database.query("select * from students WHERE id=? ",[id],(error,result)=>{
//         if(result.length===0){
//             return res.json({
//                 Message:"Student is not found"
//             })
//         }else{
//         res.status(200).json({
//             Message:"Students data get successfully",
//             data:result[0]
//         })
//     }
//     })
// });

// Fetch Student data by name using get method/////////////////////

// app.get("/getdata/:name",(req,res)=>{
//     const name=String(req.params.name);
//     database.query("select * from students WHERE name=? ",[name],(error,result)=>{
//         if(result.length===0){
//             return res.json({
//                 Message:"Student is not found"
//             })
//         }else{
//         res.status(200).json({
//             Message:"Students data get successfully",
//             data:result[0]
//         })
//     }
//     })
// });

// Add new data using post method ///////////////////////

app.post("/addStudentnewdata",(req, res)=>{
    const addNewData="INSERT INTO students(name, age) VALUES (?, ?)";
    database.query(addNewData,[req.body.name, req.body.age],(error,result)=>{
        if (error) {
            console.log("Students data not found");
        }else{
            res.status(201).json({
                Message:"new data add successfully ",
                "name":req.body.name,
                "age":req.body.age
            });
        }
    });
});

//  delete data by id using delete method//////////////////////////

app.delete("/deleteData/:id",(req,res)=>{
    const deldata="DELETE FROM students WHERE id=?;"
    const {id}=req.params;
    database.query(deldata,[id],(error,result)=>{
        if (error) {
            console.log("student data not deleted");
        }else{
            return res.json({
                Message:"Students data deleted successfully"

            });
        }
    })

});

// update data by id using put method /////////////////////////////

app.put("/updateData/:id",(req,res)=>{
    const updateData="update students set name=?,age=? where id=?";
    const id=req.params.id;
    const {name,age}=req.body;
    database.query(updateData,[name,age,id],(error,result)=>{
        if (error) {
            return res.status(500).json({
                Message:"students data  not  updated",
                error:error
            });
        }else{
            return  res.status(200).json({
                Message:"Students data updated successfylly....... ",
                data:{
                    id:id,
                    name:name,
                    age:age
                }
            })
        }
    })
})

app.listen(4000,(error)=>{
    if (error) {
        console.log("server is not running........");
    }else{
        console.log("server is running successfully.........");
        
    }
});








