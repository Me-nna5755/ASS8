
import { dabaseConnection } from "../../database/connection.js";

let { client, dbName } = await dabaseConnection();

export const addBook = async (data) => {

    let result = await client
        .db(dbName)
        .collection("books")
        .insertOne(data);

    return result;
};

export const addBooks = async (data) => {

    let result = await client
        .db(dbName)
        .collection("books")
        .insertMany(data);

    return result;
};

export const addLog = async (data) => {

    let result = await client
        .db(dbName)
        .collection("logs")
        .insertOne(data);

    return result;
};

///////
export const updateBook = async () => {

    let result = await client
        .db(dbName)
        .collection("books")
        .updateOne(
            { title: "Future" },
            {
                $set: {
                    year: 2022
                }
            }
        );

    return result;
};

export const getBookByTitle = async (title) => {

    let result = await client
        .db(dbName)
        .collection("books")
        .findOne({ title });

    return result;
};


export const booksBetweenYears = async (from, to) => {

    let result = await client
        .db(dbName)
        .collection("books")
        .find({
            year: {
                $gte: Number(from),
                $lte: Number(to)
            }
        })
        .toArray();

    return result;
};


export const booksByGenre = async (genre) => {

    let result = await client
        .db(dbName)
        .collection("books")
        .find({
            genres: genre
        })
        .toArray();

    return result;
};



export const skipLimitBooks = async () => {

    let result = await client
        .db(dbName)
        .collection("books")
        .find({})
        .sort({ year: -1 })
        .skip(2)
        .limit(3)
        .toArray();

    return result;
};



export const yearInteger = async () => {

    let result = await client
        .db(dbName)
        .collection("books")
        .find({
            year: {
                $type: "int"
            }
        })
        .toArray();

    return result;
};



export const excludeGenres = async () => {

    let result = await client
        .db(dbName)
        .collection("books")
        .find({
            genres: {
                $nin: ["Horror", "Science Fiction"]
            }
        })
        .toArray();

    return result;
};



export const deleteBeforeYear = async (year) => {

    let result = await client
        .db(dbName)
        .collection("books")
        .deleteMany({
            year: {
                $lt: Number(year)
            }
        });

    return result;
};



export const aggregate1 = async () => {

    let result = await client
        .db(dbName)
        .collection("books")
        .aggregate([
            {
                $match: {
                    year: {
                        $gt: 2000
                    }
                }
            },
            {
                $sort: {
                    year: -1
                }
            }
        ])
        .toArray();

    return result;
};



export const aggregate2 = async () => {

    let result = await client
        .db(dbName)
        .collection("books")
        .aggregate([
            {
                $match: {
                    year: {
                        $gt: 2000
                    }
                }
            },
            {
                $project: {
                    _id: 0,
                    title: 1,
                    author: 1,
                    year: 1
                }
            }
        ])
        .toArray();

    return result;
};


// 18- Aggregation 3
export const aggregate3 = async () => {

    let result = await client
        .db(dbName)
        .collection("books")
        .aggregate([
            {
                $unwind: "$genres"
            }
        ])
        .toArray();

    return result;
};
// 19- Aggregation 4


export const aggregate4 = async () => {

    let result = await client
        .db(dbName)
        .collection("books")
        .aggregate([
            {
                $lookup: {
                    from: "logs",
                    localField: "title",
                    foreignField: "book",
                    as: "logs"
                }
            }
        ])
        .toArray();

    return result;
};