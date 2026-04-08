const express = require("express");
const nodemailer = require("nodemailer");
const app = express();

app.use(express.json());

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "yourgmail@gmail.com",
    pass: "your_app_password"
  }
});

app.post("/order", (req,res)=>{
    const {message} = req.body;

    transporter.sendMail({
        from: "yourgmail@gmail.com",
        to: "oranukaebube2@gmail.com",
        subject: "New Fundz Order",
        text: message
    });

    res.send("Email sent");
});

app.listen(3000, ()=>console.log("Server running"));