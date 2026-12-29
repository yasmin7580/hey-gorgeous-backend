const express = require('express');
const cors = require("cors")
require("dotenv").config()
const app = express()
app.use(cors())
app.use(express.json())
const port = process.env.PORT || 8000
const { MongoClient } = require("mongodb")
app.get('/', (req, res) => {
    res.send('Hey Gorgeous server is running')
})


const client = new MongoClient(process.env.MONGODB_URI);

async function connectToMongoDB() {
    try {
        const db = client.db("HeyGorgeous")
        const usersCollection = db.collection("users")

        app.post("/user", async (req, res) => {
            const userInfo = req.body
            const result = await usersCollection.insertOne(userInfo)
            res.send(result)
        })









































        console.log("You successfully connected to MongoDB!");
        return client;
    } catch (err) {
        console.dir(err);
    }
}

connectToMongoDB()


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})