import express from 'express';
import mongoose from 'mongoose';
import router from './routes';

const app = express();
app.use(express.json());

const MONGO_URL = "mongodb://127.0.0.1:27017";
mongoose.connect(MONGO_URL, {
    dbName: "restAPI",
})
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((err) => {
        console.log('MongoDB connection error:', err);
    });    

app.use("/", router);
    
app.listen(4000, () => {
    console.log('Server is running on port 4000');
});
