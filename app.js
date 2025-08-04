const express = require('express');
const app = express();
require('dotenv').config();
const port = process.env.port;

const emproutes = require('./routes/basicroutes');
const nav = [];

app.set('view engine', 'ejs'); 
app.use(express.static('public'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/', emproutes(nav));

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
