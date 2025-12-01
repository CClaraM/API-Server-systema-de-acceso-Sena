// /src/controllers/userAuth.controller.js
import bcrypt from "bcrypt";
import { User } from "../models/user.model.js";
import { TokenService } from "../services/TokenService.js";
import { errorResponse } from "../utils/errorResponse.js";

export const UserAuthController = {
  async login(req, res) {
    try {
      const { correo, password } = req.body;

      if (!correo || !password) {
        return errorResponse(res, 400, "Faltan datos");
      }

      const user = await User.findByCorreo(correo);
      if (!user) {
        return errorResponse(res, 401, "Usuario no encontrado");
      }

      if (user.password === "NO_LOGIN") {
        return errorResponse(res, 401, "Usuario sin acceso");
      }

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        return errorResponse(res, 401, "Credenciales incorrectas");
      }

      const token = TokenService.signUserToken(user.id_usuario, user.rol);

      return res.json({
        userId: user.id_usuario,
        role: user.rol,
        accessToken: token
      });

    } catch (e) {
      console.error("user login:", e);
      return errorResponse(res, 500, "Error interno");
    }
  }
};
