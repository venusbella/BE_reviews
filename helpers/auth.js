'use strict'

let jwt = require('jwt-simple');
let moment = require('moment');

let secret = 'MCPims402420.2010*';

function generateToken(user){
    let payload = {
        sub : user._id,
        name : user.name,
        email : user.email,
        role : user.role,
        iat  : moment().unix(),
        exp  : moment().add('12', 'hours').unix()
    }

    return jwt.encode(payload, secret);
}

function validateToken(req, resp, nextStep){
    try{
        let token = req.headers.authorization;
        let cleanToken = token.replace('Bearer ', '');

        let payload = jwt.decode(cleanToken, secret);

        req.user = payload;

        nextStep();
    }
    catch(ex){
        resp.status(401).send({'message': 'Token Invalido'});
    }
}




module.exports = {generateToken, validateToken}
