'use strict'

let User = require('../models/users');
let token = require('../helpers/auth');
let bcrypt = require('bcryptjs');

function createUser(req, resp){
    let salt = bcrypt.genSaltSync(15);

    let newUser = new User();
    newUser.name = req.body.name;
    newUser.email = req.body.email;
    let password = req.body.password;
    newUser.password = bcrypt.hashSync(req.body.password, salt);
    
    

    newUser.save().then(
        (userCreated) => {
            resp.status(201).send({"message": "Usuario creado"});
        },
        err => {
            resp.status(500).send({"message": "Error while creating the user", "error": err});
        }
    );
}

function loginUser(req, resp){
    User.findOne({'email': req.body.email}).then(
        (userFound) => {
            if(userFound == null){
                resp.status(404).send({"message": "El usuario no existe"});
                return;
            }

            if(bcrypt.compareSync(req.body.password, userFound.password)){
                resp.status(200).send({'message': 'success', 'token': token.generateToken(userFound), 'role': userFound.role});
            }
            else{
                resp.status(401).send({"message": "Contraseña incorrecta"}); 
            }
        },
        err => {
           resp.status(500).send({"message": "Error", "error": err}); 
        }
    );
}

module.exports = {createUser, loginUser}
