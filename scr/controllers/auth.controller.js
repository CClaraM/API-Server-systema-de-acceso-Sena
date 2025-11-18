import { errorResponse } from "../utils/errorResponse.js";
import { TokenService } from "../services/TokenService.js";
import { Device } from "../models/device.model.js";

export const AuthController = {
  async refresh(req, res) {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) return errorResponse(res, 400, "No se envió refreshToken");

      let payload;
      try {
        payload = TokenService.verify(refreshToken);
      } catch {
        return errorResponse(res, 401, "refreshToken inválido");
      }

      if (payload.type !== "refresh") {
        return errorResponse(res, 401, "No es refreshToken");
      }

      const active = await Device.existsActive(payload.sub);

      if (!active) return errorResponse(res, 404, "Dispositivo no encontrado");

      const newAccess = TokenService.signAccessToken(payload.sub);
      const newRefresh = TokenService.signRefreshToken(payload.sub);

      return res.json({
        accessToken: newAccess,
        refreshToken: newRefresh
      });

    } catch (e) {
      console.error("refresh:", e);
      return errorResponse(res, 500, "Error interno");
    }
  }
};
