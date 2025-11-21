const { error } = require("console");
const exp=require("express");
const multer = require("multer");
const db=require("./db")
const path = require("path");
const app=exp();
app.use(exp.json());
app.use("/uploaded",exp.static('uploaded'))

const storage=multer.diskStorage({
    destination:"./uploaded",
    filename:(req,file,cb)=>{
        cb(null,Date.now()+path.extname(file.originalname))
    }
});

const upload=multer({storage}); 
//////________Single image____________////////////
// app.post("/image_upload_single",upload.single('image'),(req,res)=>{
//     if (!req.file) {
//         res.json({
//             Message:"image not uploaded"
//         })
//     }else{
//         res.status(200).json({
//             Message:"image uploaded successfully",
//             filename:req.body.filename,
//             path:`uploads/${req.file.filename}`x`
//         })
//     }
// });

////____________Multiple images__________________///////////////////

// app.post("/image_upload_multi",upload.array('images'),(req,res)=>{
//     if (!req.file) {
//         res.json({
//             Message:"image not uploaded",
//         })
//     }else{
//         res.status(200).json({
//             Message:"image uploaded successfully",
//             filename:req.body.filename,
//             path:`uploads/${req.file.filename}`
//         })
//     }
// })

/////______________image uploaded by database _______________/////////////////
app.post("/upload_image_datbase", upload.single('image'), (req, res) => {

    if (!req.file) {
        return res.json({ Message: "image not uploaded" });
    }

    const filename = req.file.filename;

    const sql = "INSERT INTO iamges(filename) VALUES (?)";

    db.query(sql, [filename], (error, result) => {
        if (error) {
            return res.status(500).json({
                Message: "database error",
                error: error
            });
        }

        res.status(200).json({
            Message: "Image uploaded successfully",
            file: req.file
        });
    });
});

app.listen(4000,(error)=>{
    if (error) {
        console.log("server is not  running")
    }else{
        console.log("server is running successfully")
    }
})
