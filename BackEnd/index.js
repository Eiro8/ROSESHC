const express = require('express');
const app = express();
const db = require('./models')
const review = require('./routes/review');


app.use('/review' , review); 
// usar o Reviews.js pra cuidar
// dos endpoints que começam com review

db.sequelize.sync().then(() => {
    app.listen(3001, () => {
        console.log("Servidor rodando na port 3001.");
    });
});


