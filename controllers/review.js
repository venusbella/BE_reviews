'use strict';

let Review = require('../models/review'); 


async function createReview(req, res) {
    let requestBody = req.body;
    
    
    let nombreRest = requestBody.nombreRest;
    let calificacion = requestBody.calificacion;
    let fechaVisita = requestBody.fechaVisita;
    let observaciones = requestBody.observaciones;

   
    if (!nombreRest || !calificacion || !fechaVisita) {
        return res.status(400).send({ 'message': 'Debes completar los campos requeridos.' });
    }
    
    let newReview = new Review({
        nombreRest, 
        calificacion, 
        fechaVisita, 
        observaciones,
        userId: req.user.sub 
    });
    
    try {
        const savedReview = await newReview.save(); 
        res.status(201).send({ 'message': 'Reseña agregada exitosamente', review: savedReview });
    } catch (err) {
        console.error(err);
        res.status(500).send({ 'message':'Error al agregar la reseña.'});
    }
}


async function getReviews(req, res) {
    let userId = req.user.sub;

    try {
        
        const reviews = await Review.find({ userId: userId }).exec(); 

        if (!reviews || reviews.length === 0) {
            return res.status(200).send({ message: 'El usuario no tiene reseñas registradas.', reviews: [] });
        }
        
        return res.status(200).send({ reviews });
    } catch (err) {
        console.error(err);
        return res.status(500).send({ message: 'Error en la petición de reseñas.', error: err });
    }
}


async function getOneReview(req, res) {
    let reviewId = req.params.id;
    let userId = req.user.sub;
    
    try {
        
        const review = await Review.findOne({ _id: reviewId, userId: userId }).exec();

        if (!review) {
            return res.status(404).send({ message: 'La reseña no existe o no te pertenece.' });
        }
        
        return res.status(200).send({ review });
    } catch (err) {
        console.error(err);
        return res.status(500).send({ message: 'Error en la petición de la reseña.', error: err });
    }
}


async function updateReview(req, res) {
    let reviewId = req.params.id;
    let update = req.body;
    let userId = req.user.sub;

    try {
        
        const reviewUpdated = await Review.findOneAndUpdate(
            { _id: reviewId, userId: userId }, 
            update, 
            { new: true } 
        ).exec();

        if (!reviewUpdated) {
            return res.status(404).send({ message: 'No puedes actualizar esta reseña. No existe o no te pertenece.' });
        }

        return res.status(200).send({ review: reviewUpdated });
    } catch (err) {
        console.error(err);
        return res.status(500).send({ message: 'Error al actualizar la reseña.', error: err });
    }
}


async function deleteReview(req, res) {
    let reviewId = req.params.id;
    let userId = req.user.sub;

    try {
        
        const reviewRemoved = await Review.findOneAndDelete(
            { _id: reviewId, userId: userId }
        ).exec();

        if (!reviewRemoved) {
            return res.status(404).send({ message: 'No puedes eliminar esta reseña. No existe o no te pertenece.' });
        }

        return res.status(200).send({ message: 'Reseña eliminada correctamente.' });
    } catch (err) {
        console.error(err);
        return res.status(500).send({ message: 'Error al eliminar la reseña.', error: err });
    }
}


module.exports = { createReview, getReviews, getOneReview, updateReview, deleteReview };