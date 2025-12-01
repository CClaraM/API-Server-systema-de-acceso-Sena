import { errorResponse } from "../utils/errorResponse.js";
import { TokenService } from "../services/TokenService.js";
import { TST } from "../models/tst.model.js";
import { Device } from "../models/device.model.js";

export const DeviceController = {
  async enroll(req, res) {
    try {
      const { tst, deviceKey, config } = req.body;

      if (!tst || !deviceKey || !config) {
        return errorResponse(res, 400, "Faltan parámetros");
      }

      const validTst = await TST.findValid(tst);

      if (!validTst) return errorResponse(res, 400, "TST inválido o expirado");

      const device = await Device.create({
        deviceKey,
        regional: validTst.regional,
        centro: validTst.centro,
        ambiente: validTst.ambiente,
        config
      });

      await TST.markUsed(validTst.id, device.id);

      const accessToken = TokenService.signAccessToken(device.id);
      const refreshToken = TokenService.signRefreshToken(device.id);

      return res.json({
        deviceId: device.id,
        regional: device.regional,
        centro: device.centro,
        ambiente: device.ambiente,
        accessToken,
        refreshToken
      });
    } catch (e) {
      console.error("enroll:", e);
      return errorResponse(res, 500, "Error interno");
    }
  },

  async ping(req, res) {
    try {
      const deviceId = req.deviceId;
      await Device.updateLastSeen(deviceId);

      return res.json({ status: "ok" });

    } catch (e) {
      console.error("ping:", e);
      return errorResponse(res, 500, "Error interno");
    }
  }
};

/* Integrado a sispa
// /src/controllers/device.controller.js
import { errorResponse } from "../utils/errorResponse.js";
import { TokenService } from "../services/TokenService.js";
import { TST } from "../models/tst.model.js";
import { Device } from "../models/device.model.js";

export const DeviceController = {
  async enroll(req, res) {
    try {
      const { tst, deviceKey, config } = req.body;

      if (!tst || !deviceKey || !config) {
        return errorResponse(res, 400, "Faltan parámetros");
      }

      const validTst = await TST.findValid(tst);
      if (!validTst) return errorResponse(res, 400, "TST inválido o expirado");

      // 🔐 FK real: viene de SISPA ambiente
      const ambiente_id = validTst.ambiente_id;

      const jwtSecret = crypto.randomUUID();

      const device = await Device.create({
        deviceKey,
        ambiente_id,
        jwtSecret,
        config
      });

      await TST.markUsed(validTst.id, device.id);

      const accessToken = TokenService.signAccessToken(device.id, jwtSecret);
      const refreshToken = TokenService.signRefreshToken(device.id, jwtSecret);

      return res.json({
        deviceId: device.id,
        ambiente_id,
        accessToken,
        refreshToken
      });

    } catch (e) {
      console.error("enroll:", e);
      return errorResponse(res, 500, "Error interno");
    }
  },

  async ping(req, res) {
    try {
      const deviceId = req.deviceId;

      await Device.updateLastSeen(deviceId);
      return res.json({ status: "ok" });

    } catch (e) {
      console.error("ping:", e);
      return errorResponse(res, 500, "Error interno");
    }
  }
};
*/