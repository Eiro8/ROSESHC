import userModel from "../models/userModel.js";

export const getUserData = async (req, res) => {
    try {
        const { userID } = req.body;

        //verifica existencia do user pelo userID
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
                isAccountVerified: user.isAccountVerified
            }
        });
    } catch (error) {
        res.json({ success: false, message: 'UD52: ' + error.message });
    }


}
