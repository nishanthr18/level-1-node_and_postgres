import { Router } from "express";
import { validateToken } from "../middlewares/validateToken.js";
import { pool } from '../config/db.js';
import { createUser, deleteUserInfo, getAllUserList, getUser, updateUserInfo } from "../services/user.service.js";

export const userRoutes = Router();

// userRoutes.use(validateToken);

/**
 * 
 * POST /users
 * GET /users
 * GET /users/:id
 * PUT /users/:id
 * DELETE /users/:id
 * 
 */

userRoutes.post('/users', async (req, res) => {
    try {
        const { usersList } = req.body;

        if (!Array.isArray(usersList) || !usersList.length) {
            return res.status(400).json({
                message: 'Invalid request: usersList must be a non-empty array.'
            });
        }

        // 2. Filter out valid users and map them to a list of promises
        const creationPromises = usersList
            .filter(user => user?.name && user?.email && user?.password)
            .map(user => createUser(user.name, user.email, user.password));

        if (creationPromises.length === 0) {
            return res.status(400).json({
                message: 'No valid user data provided.'
            });
        }

        const results = await Promise.allSettled(creationPromises);

        const successful = results.filter(r => r.status === 'fulfilled');
        const failed = results.filter(r => r.status === 'rejected');

        return res.status(201).json({
            success: true,
            message: `${successful.length} users created, ${failed.length} failed.`,
            errors: failed.map(f => f.reason.message)
        });

    } catch (error) {
        console.error('Bulk user creation error:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error processing your request.'
        });
    }
});

userRoutes.get('/users/:id', async (req, res) => {
    const id = req.params.id;

    console.log({id})

    const user = await getUser(id);

    console.log({user})

    if(!user){
        return res.status(404).json({
            message: 'user not found'
        })
    };

    return res.status(200).json({user});
})

userRoutes.get('/users', async (_req, res) => {
    const users = await getAllUserList();

    res.status(200).json({
        success: true,
        users
    })
})

userRoutes.put('/users/:id', async (req, res) => {
    const id = req.params.id;
    const {name, email} = req.body;

    const payload = {
        id,
        name,
        email
    }

    const user = await updateUserInfo(payload);

    if(!user){
        return res.status(500).json({
            success: false
        })
    };

    res.status(201).json({
        user
    })

    return;
})

userRoutes.delete('/users/:id', async (req, res) => {
    const id = req.params.id;

    const deletedUser = await deleteUserInfo(id);

    if(!deletedUser){
        return res.status(500).json({
            success: false
        })
    };

    return res.status(200).json({deletedUser});
})
