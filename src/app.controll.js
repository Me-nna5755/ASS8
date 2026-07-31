
import express from "express";
import { dabaseConnection } from "./database/connection.js";

import collectionRouter from "./module/collection/collection.controller.js";
import booksRouter from "./module/books/books.controller.js";

export const bootstrap = async () => {

    const app = express();

    app.use(express.json());

   
    await dabaseConnection();

   
    app.use(collectionRouter);
    app.use(booksRouter);

    app.get("/", (req, res) => {
        res.json({ message: "Server is running" });
    });

    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });

};