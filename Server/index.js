const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');


//creating an app by calling the express function
const app = express();
require('dotenv').config();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL, {
    proxyUsername:true,
    useUnifiedTopology: true
    
}).then(() => {
    console.log("Connected to MongoDB");
}).catch((err) => {
    console.log(err.message);
});


//creating a server
const server = app.listen(process.env.PORT, () => {
    console.log(`Server started on port ${process.env.PORT}`);
});