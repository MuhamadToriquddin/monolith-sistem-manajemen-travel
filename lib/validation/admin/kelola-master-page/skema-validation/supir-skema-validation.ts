import { z } from "zod";
import { supirSkemaValidation } from "../../tambah-master-page/skema-validation/supir-skema-validation";

export const editSupirSkemaValidation = supirSkemaValidation.extend({
    id:z.number()
})

