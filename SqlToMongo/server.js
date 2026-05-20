const express = require('express');
const app = express()
const convert = require('./routes/convert');
const port = 5000;
app.use(express.json());
app.use('/api', convert);
app.listen(port,()=>{
console.log(`The server start http://localhost:${port}`);
})





