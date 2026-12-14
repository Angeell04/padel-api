import type { Booking, Court, Filtros, NewBooking } from "../types/padel-interface";
import { HttpError } from "../utils/http_error";
import { v4 as uuid } from "uuid";                                  // para generar el id
import * as adaptador from "../database/adaptador";
import { getOneCourt } from "./court_services";
import { toHttpError } from "../utils/http_error";

// Mira court_services.ts como ejemplo: cada función usa try / catch y lanza toHttpError(error).

// TODO A2: devuelve las reservas aplicando los filtros (llama a loadBookings)
const getAllBookings = async (filtros: Filtros): Promise<Booking[]> => {
    try{    
        return await adaptador.loadBookings();
    }catch{
        throw new HttpError(501, "TODO A2: getAllBookings");
    }
    
};

// TODO A3: devuelve la reserva o lanza HttpError 404 si no existe
const getOneBooking = async (id: string): Promise<Booking | undefined> => {
    try{
        return await adaptador.loadBooking(id);
    }catch{
        throw new HttpError(404, "No se ha encontrado el booking");
    }
    
};

// TODO A4: reglas de negocio
//   1) la pista debe existir  -> getOneCourt ya lanza el 404
//   2) la pista no puede estar reservada a esa fecha y hora -> HttpError 409
//   3) crea la reserva con id (uuid) y createdAt (new Date().toISOString()), guárdala y devuélvela
//      (guarda el nombre sin espacios sobrantes: playerName.trim())
const createOneBooking = async (datos: NewBooking): Promise<Booking> => {
    try{
        const court: Court | undefined = await adaptador.loadCourt(datos.courtId);
    const create = (new Date().toISOString());
    const id = uuid();
    
    const courtId = datos.courtId;
    const hora = datos.hour;
    const player = datos.playerName;
    const fecha = datos.date
    const booking: Booking = {
            id: id,
            courtId: courtId,
            playerName: player.trim(),
            date: fecha,
            hour: hora,
            createdAt: create
        }
    
        
        const createdBooking = await adaptador.createBooking(booking);
    
    return booking;
    }catch(error){
        throw new HttpError(404,'La pista no se ha podido crear')
    }
    
};

// TODO A5: elimina la reserva o lanza HttpError 404 si no existía
const deleteOneBooking = async (id: string): Promise<void> => {
    try{
        await adaptador.deleteBooking(id);
    }catch{
        throw new HttpError(404, "No existe la reserva");
    }
    
};

export {
    getAllBookings,
    getOneBooking,
    createOneBooking,
    deleteOneBooking
};
