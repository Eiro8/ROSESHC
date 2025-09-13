import userModel from "../models/userModel.js";

export const getUserData = async (req, res) => {
    try {

        const userID  = req.userId;

        if (!userID) {
            return res.json({ success: false, message: "UD53: userID não fornecido" });
        }

        //verifica existencia do user peSlo userID
        const user = await userModel.findById(userID);
        // caso o usuario nao seja encontrado = erro
        if (!user) {
            return res.json({ success: false, message: "UD51: Erro ao autenticar com usuário" })
        }
        // caso dê certo, retorna as infos do usuario.
        res.json({
            success: true,
            userData: {
                name: user.name,
                gmail: user.gmail,
                isAccountVerified: user.isAccountVerified
            }
        });
    } catch (error) {
        res.json({ success: false, message: 'UD52: ' + error.message });
    }


}
