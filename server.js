const express = require("express");

const app = express();


const students = [
    { id: 1, name: "أحمد", grade: 85 },
    { id: 2, name: "سارة", grade: 45 },
    { id: 3, name: "ليث", grade: 72 }
];


app.get("/", (req, res) => {
    res.send("أهلاً من السيرفر تبعي!");
});

app.get("/name",(req,res)=>{
    res.send("My Name Is Anas")
})
app.get("/55",(req,res)=>{
    res.status(404);
})

app.get("/hello/:name",(req,res)=>{
    const name = req.params.name;
    res.status(202).json({ "message": name })
})
app.get("/double/:num", (req, res) => {
  const num = Number(req.params.num);

  if (Number.isNaN(num)) {
    return res.status(400).json({ message: "هذا مش رقم" });
  }

  res.json({ result: num * 2 });
})

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});


app.get("/square/:num", (req, res) => {
  const num = Number(req.params.num);

  if (Number.isNaN(num)) {
    return res.status(400).json({ message: "هذا مش رقم" });
  }

  res.json({ result: num * 2 });
});

app.get("/sum/:num1/:num2", (req, res) => {
  const num1 = Number(req.params.num1);
  const num2 = Number(req.params.num2);

if (Number.isNaN(num1) || Number.isNaN(num2)) {
        return res.status(400).json({ message: "هذا مش رقم" });
  }

  res.json({ result: num1 + num2 });
});