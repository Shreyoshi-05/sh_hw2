import express from "express";

export const stdentRouter = express.Router();
let students = [];
let id = 1;

stdentRouter.post("/student",(req,res)=>{
  const{name, roll} = req.body;

  let obj = {
    id: id++,
    name,
    roll
  };

  if(!name || !roll){
    return res.json({
      message:"name and roll is not available"
    })
  };

  students.push(obj);

  res.status(200).json({
    success:true,
    students
  })
});

stdentRouter.get("/student",(req,res)=>{
  res.status(200).json({
    message: "those are students",
    students
  })
});

stdentRouter.get("/student/:id",(req,res)=>{
  const id = req.params.id;

  if(!id){
    return res.send("id is not available");
  }

  let ans = students.filter((ss)=>ss.id == id);

  res.status(200).json({
    success:true,
    student:ans
  })
});