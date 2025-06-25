import { z } from "zod";
import { ruteSkemaValidation } from "../../tambah-master-page/skema-validation/rute-skema-validation";

export const editRuteSkemaValidation = ruteSkemaValidation.extend({
    id:z.number()
})

