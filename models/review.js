'use strict';

let mongoose = require('mongoose');

let Schema = mongoose.Schema;

let ReviewSchema = Schema({
    nombreRest: String,
    calificacion: Number,
    fechaVisita: Date,
    observaciones: String,
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
});

module.exports = mongoose.model('review', ReviewSchema);