import express from "express";
import { stdentRouter } from "./router/students.js";

const app = express();

app.use(express.json());
app.use(stdentRouter);

app.use((req,res)=>{
  res.send("404 Page Not Found");
})

const port =  3000;
app.listen(port,()=>{
  console.log("server is running on", port);
})