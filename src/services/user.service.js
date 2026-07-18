import bcrypt from "bcryptjs";
import { 
    createUsersRecordInDB, 
    findUserByEmail, 
    getAllUsers, 
    getUserById, 
    updateUser, 
    deleteUser 
} from "../repositories/user.repository.js";

export const createUser = async (name, email, password) => {
    // 1. Basic sanity checks
    if (!name?.trim() || !email?.trim() || !password) {
        throw new Error('Provide valid info');
    }

    // 2. Normalize data
    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await findUserByEmail(normalizedEmail);
    if (existingUser) {
        throw new Error('User already exists');
    }

    // 4. Hash password with constant cost factor
    const SALT_ROUNDS = 12;
    const hashPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // 5. Store in DB
    return await createUsersRecordInDB(name.trim(), normalizedEmail, hashPassword);
};

export const getAllUserList = async () => {
    const result = await getAllUsers();

    return result;
}

export const updateUserInfo = async (payload) => {
    if(!payload){
        return;
    };

    const {id, name, email} = payload;

    const updatedUser = await updateUser(name, email, id);

    return updatedUser;
};

export const getUser = async (id) => {
    if(!id) return;

    const user = await getUserById(id);

    return user;
};

export const deleteUserInfo = async (id) => {
    if(!id) return ;

    const deletedUser = await deleteUser(id);

    return deleteUser;
}