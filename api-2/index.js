import express from "express";
import mongoose from "mongoose";
mongoose.connect("mongodb://127.0.0.1:27017/api-themovies");
const app = express();

app.use(express.urleconded({ extended: false }));
app.use(express.json());

app.get("/", (req, res) => {
    const movies = [
        {
            title: "A viagem de Chihiro",
            year: "2001",
            genre: "Aventura",
            classification: "L",
            plataform: "Netflix"
        }
    ];
    res.json(movies);
})

const port = 4000;
app.listen(port, (error) => {
    if (error) {
        console.log(error);
    }
    console.log(`API rodando em http://loclahost:${port}.`);
});