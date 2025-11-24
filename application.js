'use strict'

let express = require('express');
let bodyParser = require('body-parser');
let cors = require('cors');

let routerReview = require('./routes/review');
let routerUsers = require('./routes/users');


let application = express();

application.use(bodyParser.json());
application.use(cors());

application.use(routerReview);
application.use(routerUsers);

module.exports = application;

