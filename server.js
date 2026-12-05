<<<<<<< HEAD
const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "frontend")));

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
=======
const express=require('express');
const app=express();
const port=process.env.PORT ||3000;

console.log("Iam in server.js file");
console.log("Iam in earth");
>>>>>>> 963e869d5b7f18b83b4115d8912a1aff23429876
