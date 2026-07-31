
import { dabaseConnection } from "../../database/connection.js";

let { client, dbName } = await dabaseConnection();

//////////////////////////////
// 1- Create Explicit Collection (books)
//////////////////////////////

export const createBooksCollection = async () => {

    await client.db(dbName).createCollection("books", {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: ["title"],
                properties: {
                    title: {
                        bsonType: "string",
                        minLength: 1
                    }
                }
            }
        }
    });

    return {
        message: "Books collection created successfully"
    };
};

//////////////////////////////
// 2- Create Implicit Collection (authors)
//////////////////////////////

export const createAuthorsCollection = async () => {

    await client.db(dbName)
        .collection("authors")
        .insertOne({
            name: "Ahmed",
            country: "Egypt"
        });

    return {
        message: "Authors collection created successfully"
    };
};

//////////////////////////////
// 3- Create Capped Collection (logs)
//////////////////////////////

export const createLogsCollection = async () => {

    await client.db(dbName).createCollection("logs", {
        capped: true,
        size: 1024 * 1024
    });

    return {
        message: "Logs collection created successfully"
    };
};

//////////////////////////////
// 4- Create Index
//////////////////////////////

export const createBookIndex = async () => {

    await client.db(dbName)
        .collection("books")
        .createIndex({
            title: 1
        });

    return {
        message: "Index created successfully"
    };
};