import jwt from 'jsonwebtoken';

export const authMiddleware = async (req, res) => {
    const {email} = req.body;

    if(!email){
        res.status(400).json({
            message: 'send valid email'
        });

        return ;
    }

    const token = await jwt.sign({email}, "my_secret");

    res.cookie("token", token);
    res.status(200).json({message: 'token shared successfully!'})
}