//express app that serves as html file

var express = require('express');
var app = express();

app.set('view engine', 'ejs');

const URL = process.env.BACKEND_URL || 'http://127.0.0.1:8000/api';


app.get('/', async function (req, res) {
    const options = {
        method: 'GET'
    };

    try {
        let response = await fetch(URL, options);
        response = await response.json();
        res.render('index', response)
    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: `Internal Server Error.` });
    }
});
app.listen(3000, function () {
    console.log('Server is running on http://localhost:3000');
});