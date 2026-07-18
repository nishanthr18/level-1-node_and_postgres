export const validateToken = async (req, res, next) => {
    const {token} = req.headers.authorization;

    const payload = token.split(" ")[1];

    const verify = token.verify(payload, "my_secret");

    if(!verify){
        return res.status(401).json({message: 'unauth!'})
    };

    next();
}