const express = require("express");
const cors = require("cors");
const db=require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend is working");
});


app.get("/api/details", (req, res) => {

    const sql = "SELECT * FROM details";

     
    db.query(sql, (err, result) => {

        if(err){
            console.log(err);
            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.json(result);
    });

});

app.post("/api/details", (req, res) => {

    const { name, age, marks } = req.body;

    const sql =
    "INSERT INTO details(name, age, marks) VALUES (?, ?, ?)";

    db.query(sql, [name, age, marks], (err, result) => {

        if(err){
            console.log(err);

            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.json({
            message: "Student Added Successfully",
            id: result.insertId
        });

    });

});app.put("/api/details/:id", (req, res) => {

    const id = req.params.id;

    const { name, age, marks } = req.body;

    const sql =
    "UPDATE details SET name=?, age=?, marks=? WHERE id=?";

    db.query(
        sql,
        [name, age, marks, id],
        (err, result) => {

            if(err){
                console.log(err);

                return res.status(500).json({
                    message: "Database Error"
                });
            }

            res.json({
                message: "Student Updated Successfully"
            });

        }
    );

});



app.delete("/api/details/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM details WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if(err){
            console.log(err);

            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.json({
            message: "Student Deleted Successfully"
        });

    });

});



app.listen(9000, () => {
    console.log("Server running on port 9000");
});