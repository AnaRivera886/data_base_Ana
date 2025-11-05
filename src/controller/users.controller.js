// Controlador de usuarios
import express from "express";
import prisma from '../prismaClient.js'

// Crear un nuevo usuario
export const createUser = async (req, res) => {
    const { name, email } = req.body;
    const newUser = await prisma.user.create({
        data: { 
        name, 
        email 
        }
    });
    res.status(201).json(newUser);
}


// Traer todos los usuarios
export const getAllusers = async (req, res) => {
    const users = await prisma.user.findMany();
    res.status(200).json(users);
}  

// Traer un usuario por ID
export const getUserById = async (req, res) => {
    const { id } = req.params;
    const user = await prisma.user.findUnique({
        where: { id: parseInt(id) }
    });
    res.status(200).json(user);
}

// Actualizar un usuario
export const updateUser = async (req, res) => {
    const { id, name, email } = req.body; 
    const updatedUser = await prisma.user.update({
        where: { id: parseInt(id) },
        data: { name, email }
    });
    res.status(200).json(updatedUser);
}

// Eliminar un usuario
export const deleteUser = async (req, res) => {
    const { id } = req.params;  
    await prisma.user.delete({
        where: { id: parseInt(id) }
    });
    res.status(204).send();
}
export {createUser, getAllusers, getUserById, updateUser, deleteUser};


//params = un solo valor que viene en la url
//query = varios valores que vienen en la url
//body = valores masivos que vienen en el cuerpo de la peticion

        //ELEMENTOS DE PRISMA

//async= funciones que trabajan con promesas
//await= espera a que una promesa se resuelva
//findMany= trae varios registros
//findUnique= trae un solo registro
//create= crea un registro
//update= actualiza un registro
//delete= elimina un registro