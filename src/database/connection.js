
import { MongoClient } from "mongodb";


const url = "mongodb://localhost:27017";

export const dabaseConnection = async () => {

    const client = new MongoClient(url);

    await client.connect();

    console.log("Connected successfully to server");

    const dbName = "school";

    return {
        client,
        dbName
    };
};