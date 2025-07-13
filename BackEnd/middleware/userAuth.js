import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
    const { token } = req.cookies;

    if (!token) {
        return res.json({ success: false, message: 'Não autorizado. Entre em sua conta denovo.' });
    }
    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

        if (tokenDecode.id) {
            req.userId = tokenDecode.id;
        } else {
            return res.json({ success: false, message: 'Não autorizado. Entre em sua conta denovo.' });
        }
        next();

    } catch (error) {
        return res.json({ success: false, message: 'UA: ' + error.message });
    }
}

export default userAuth;