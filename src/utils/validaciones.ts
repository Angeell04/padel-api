import { isNumberObject } from "node:util/types";
import type { NewBooking } from "../types/padel-interface";
import { HttpError } from "./http_error";

// TODO B1: comprueba que el texto tiene formato YYYY-MM-DD y que la fecha existe de verdad (no vale 2026-02-31)
export const esFechaValida = (valor: string): boolean => {
    if(isNumberObject(valor.substring(0, 4)) && isNumberObject(valor.substring(5, 7)) && isNumberObject(valor.substring(8))){
        return false;
    }

    if(
        Number(valor.substring(0, 4)) <= 2026 && 
        Number(valor.substring(5,7)) <= 12 && 
        Number(valor.substring(8)) <= 31&&
        (Number(
            Number(valor.substring(5,7)) == 2 && 
            Number(valor.substring(8)) <= 29
        ))){
        return true;
    }
      return false;
};

// TODO B1: valida el cuerpo del POST /bookings. Devuelve un mensaje de error claro o undefined si todo es correcto.
//   - courtId: texto no vacío
//   - playerName: texto de 3 a 40 caracteres (sin contar espacios de los extremos)
//   - date: texto con una fecha válida (usa esFechaValida)
//   - hour: número entero entre 8 y 22 (no valen 10.5 ni "10")
export const validarReserva = (body: NewBooking): string | undefined => {
    if(!body.courtId) return '400, no tiene id courtid';
    if(body.playerName.length < 3 || body.playerName.length > 40) return '400, la longitud de player tiene que estar entre 3 y 40';
    if(!esFechaValida(body.date)) return '400, la fecha no es valida';
    if(body.hour < 8 || body.hour > 22) return '400, la hora no esta entre las 8 y las 22';
    
    return;   // ahora no valida nada
};
