
import { Router } from "express";

import {
    createAuthorsCollection,
    createBookIndex,
    createBooksCollection,
    createLogsCollection
} from "./collection.server.js";

const router = Router();


router.post("/collection/books", async (req, res) => {

    let result = await createBooksCollection();

    return res.json(result);

});
////////////

router.post("/collection/authors", async (req, res) => {

    let result = await createAuthorsCollection();

    return res.json(result);

});
//////////

router.post("/collection/logs/capped", async (req, res) => {

    let result = await createLogsCollection();

    return res.json(result);

});

router.post("/collection/books/index", async (req, res) => {

    let result = await createBookIndex();

    return res.json(result);

});

export default router;