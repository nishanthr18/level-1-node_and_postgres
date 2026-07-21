import { pool } from "../config/db.js";

export const findUserByEmail = async (email) => {
    const result = await pool.query(`SELECT name, email FROM users WHERE email = $1`, [email]);
    return result.rows[0] || null; 
};

export const createUsersRecordInDB = async (name, email, password_hash) => {
    const result = await pool.query(`INSERT INTO users(name, email, password_hash) VALUES($1, $2, $3) RETURNING name, email`,
        [name, email, password_hash]);

    return result.rows[0];
};

export const getAllUsers = async () => {
    const result = await pool.query(`SELECT id, name, email FROM users ORDER BY name`);
    return result.rows ?? null;
}

export const getUserById = async (id) => {
    const result = await pool.query(`SELECT id, name, email FROM users WHERE id = $1`, [id]);
    return result.rows[0];
}

export const updateUser = async (name, email, id) => {
    const result = await  pool.query(`UPDATE users SET name=$1, email=$2 WHERE id=$3 RETURNING name, email`, [name, email, id]);
    return result.rows[0];
};

export const deleteUser = async (id) => {
    const result = await pool.query(`DELETE FROM users WHERE id = $1 RETURNING name, email, id`, [id]);
    return result.rows[0];
}