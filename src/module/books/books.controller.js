
import { Router } from "express";

import {
    addBook,
    addBooks,
    addLog,
    updateBook,
    getBookByTitle,
    booksBetweenYears,
    booksByGenre,
    skipLimitBooks,
    yearInteger,
    excludeGenres,
    deleteBeforeYear,
    aggregate1,
    aggregate2,
    aggregate3,
    aggregate4
} from "./books.server.js";

const router = Router();

// 5- Insert One Book


router.post("/books", async (req, res) => {

    let result = await addBook(req.body);

    return res.json(result);

});


// 6- Insert Many Books


router.post("/books/batch", async (req, res) => {

    let result = await addBooks(req.body);

    return res.json(result);

});


// 7- Insert Log


router.post("/logs", async (req, res) => {

    let result = await addLog(req.body);

    return res.json(result);

});


// 8- Update Book


router.patch("/books/Future", async (req, res) => {

    let result = await updateBook();

    return res.json(result);

});

// 9- Find By Title


router.get("/books/title", async (req, res) => {

    let result = await getBookByTitle(req.query.title);

    return res.json(result);

});


// 10- Between Years


router.get("/books/year", async (req, res) => {

    let result = await booksBetweenYears(
        req.query.from,
        req.query.to
    );

    return res.json(result);

});


// 11- Books By Genre


router.get("/books/genre", async (req, res) => {

    let result = await booksByGenre(req.query.genre);

    return res.json(result);

});

// 12- Skip - Limi


router.get("/books/skip-limit", async (req, res) => {

    let result = await skipLimitBooks();

    return res.json(result);

});


// 13- Year Integer


router.get("/books/year-integer", async (req, res) => {

    let result = await yearInteger();

    return res.json(result);

});


// 14- Exclude Genres


router.get("/books/exclude-genres", async (req, res) => {

    let result = await excludeGenres();

    return res.json(result);

});


// 15- Delete Before Year


router.delete("/books/before-year", async (req, res) => {

    let result = await deleteBeforeYear(req.query.year);

    return res.json(result);

});

// 16- Aggregate 1


router.get("/books/aggregate1", async (req, res) => {

    let result = await aggregate1();

    return res.json(result);

});


// 17- Aggregate 2


router.get("/books/aggregate2", async (req, res) => {

    let result = await aggregate2();

    return res.json(result);

});


// 18- Aggregate 3


router.get("/books/aggregate3", async (req, res) => {

    let result = await aggregate3();

    return res.json(result);

});

// 19- Aggregate 4


router.get("/books/aggregate4", async (req, res) => {

    let result = await aggregate4();

    return res.json(result);

});

export default router;