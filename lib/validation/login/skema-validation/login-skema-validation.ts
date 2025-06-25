import { z } from "zod";

export const loginSkemaValidation = z.object({ 
    username: z.string().nonempty({message:"Username tidak boleh kosong"}),
    password: z.string().nonempty({message:"Password tidak boleh kosong"}),
});