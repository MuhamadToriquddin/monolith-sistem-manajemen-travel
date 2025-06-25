import { z } from "zod";
import { mitraSkemaValidation } from "../../tambah-master-page/skema-validation/mitra-skema-validation";

export const editMitraSkemaValidation = mitraSkemaValidation.extend({
    id:z.number()
})


