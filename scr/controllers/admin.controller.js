import { errorResponse } from "../utils/errorResponse.js";
import { generateTST } from "../utils/tstGenerator.js";
import { TST } from "../models/tst.model.js";

export const AdminController = {
  async createTst(req, res) {
    try {
      const { regional, centro, ambiente, validMinutes = 5 } = req.body;

      if (!regional || !centro || !ambiente) {
        return errorResponse(res, 400, "Faltan regional/centro/ambiente");
      }

      const code = generateTST();
      const expiresAt = new Date(Date.now() + validMinutes * 60000);

      const tst = await TST.create({ code, regional, centro, ambiente, expiresAt });

      return res.json(tst);

    } catch (e) {
      console.error("createTst:", e);
      return errorResponse(res, 500, "Error interno");
    }
  }
};
