import { TokenService } from "../services/TokenService.js";
import { errorResponse } from "../utils/errorResponse.js";

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization || "";
  const parts = header.split(" ");

  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return errorResponse(res, 401, "Token no enviado");
  }

  const token = parts[1];

  try {
    const payload = TokenService.verify(token);

    if (payload.type !== "access") {
      return errorResponse(res, 401, "Token inválido");
    }

    req.deviceId = payload.sub;
    next();

  } catch {
    return errorResponse(res, 401, "Token inválido o expirado");
  }
}
