import { z } from "zod";

export const editUserFormValidation = z.object({ 
    username: z.string().nonempty({message:"Username tidak boleh kosong"}),
    password: z.string().nonempty({message:"Password tidak boleh kosong"}),
    role: z.string().nonempty({message:"Role tidak boleh kosong"}),
});