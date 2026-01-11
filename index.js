require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT || 8000
const cors = require('cors')
// const connectToMongo = require('./db')
// connectToMongo()
const fileupload = require("express-fileupload");
app.use(fileupload({
    useTempFiles: true
}));
// app.use(express.json())
app.use(express.json({ limit: '50mb' })); // big images
app.use(cors({ origin: true }))

// app.use('/api/sendmessage', require('./routes/twilio'))
// app.use('/api/sendemail', require('./routes/email'))
app.use('/api/auth', require('./routes/auth'))
app.use('/api/printify', require('./routes/printify'))
app.use('/api/email', require('./routes/email'))


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})