import express from "express";
import morgan from "morgan";
import { nanoid } from "nanoid";
import session from "express-session";
// custom
import { upload, uploadMiddleware } from "./multer_setup.js";

const port = 3000;
const app = express();
app.use(express.urlencoded({ extended: false }));


app.set("view-engine", "ejs")
app.use(express.static("public"));
// app.use(session({
//     secret
// }))






app.get("/", (req, res) => {

const id = nanoid(4);
// console.log('Unique ID:', id);

    res.render("index.ejs");
});

app.post("/send", uploadMiddleware, (req, res) => {

    document.querySelector("#chatForm");
    const chatForm = new FormData();
    chatForm = 

    res.render("index.ejs");
    console.log(req.body.chat)
});

app.listen(port, () => {
    // console.log(`Server running on port: ${port}`);
})