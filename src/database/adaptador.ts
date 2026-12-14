import { ApiKeyModel, BookingModel, CourtModel } from "./modelos";
import type { ApiKey, Booking, Court, Filtros } from "../types/padel-interface";
import { HttpError, toHttpError } from "../utils/http_error";
import { env } from "../config/env";

// Proyección: no devolvemos los campos internos de MongoDB (_id y __v)
const SIN_INTERNOS = { _id: 0, __v: 0 };

// courts
export const loadCourts = async (): Promise<Court[]> => {
    try {
        return await CourtModel.find({}, SIN_INTERNOS).sort({ id: 1 }).lean<Court[]>();
    } catch (error) {
        throw toHttpError(error);
    }
};



export const loadCourt = async (id: string): Promise<Court | undefined> => {
    try {
        const court = await CourtModel.findOne({ id }, SIN_INTERNOS).lean<Court | null>();
        return court ?? undefined;
    } catch (error) {
        throw toHttpError(error);
    }
};



// api keys
export const createApiKey = async (apiKey: ApiKey): Promise<boolean> => {
    try {
        await ApiKeyModel.create(apiKey);
        return true;
    } catch (error) {
        throw toHttpError(error);
    }
};



export const loadApiKeyByHash = async (keyHash: string): Promise<ApiKey | undefined> => {
    try {
        const apiKey = await ApiKeyModel.findOne({ keyHash }, SIN_INTERNOS).lean<ApiKey | null>();
        return apiKey ?? undefined;
    } catch (error) {
        throw toHttpError(error);
    }
};

export const traeApi = (): string => {
    return env.apiKey;
};

// bookings
// TODO A1-A5: implementa estas 5 funciones con Mongoose (mira loadCourts y loadCourt como ejemplo).
//  - Importa BookingModel desde "./modelos" cuando lo crees en A1.
//  - Usa la proyección SIN_INTERNOS y .lean<Booking[]>() en las lecturas.
//  - Envuelve cada función en try / catch y lanza toHttpError(error), como las anteriores.
//  - TODO B3: en createBooking, si MongoDB devuelve un error de clave duplicada (error.code === 11000),
//    lanza new HttpError(409, "La pista ya está reservada a esa fecha y hora").

// A2: devuelve las reservas ordenadas por fecha y hora, aplicando los filtros courtId y date si existen
export const loadBookings = async (): Promise<Booking[]> => {
    try {
        const bookings:Booking[] = await BookingModel.find({}, SIN_INTERNOS).sort({ id: 1 }).lean<Booking[]>();
        return bookings;
    } catch (error) {
        throw toHttpError(error);
    }
};

// A3: devuelve la reserva con ese id o undefined si no existe
export const loadBooking = async (id: string): Promise<Booking | undefined> => {
    try {
        const booking = await BookingModel.findOne({ id }, SIN_INTERNOS).lean<Booking | null>();
        return booking ?? undefined;
    } catch (error) {
        throw toHttpError(error);
    }
};

// A4: devuelve la reserva de esa pista, fecha y hora o undefined si está libre
export const loadBookingBySlot = async (courtId: string, date: string, hour: number): Promise<Booking | undefined> => {
    try{
        const bookings:Booking[] = await BookingModel.find({}, SIN_INTERNOS).sort({ id: 1 }).lean<Booking[]>();
        let booking: Booking;
        if(courtId){
            bookings.filter((booking) => booking.courtId.toLowerCase().includes(courtId.toLowerCase()))
        }

        
        booking =  bookings.filter((booking) => booking.hour == hour)[0]
        
        return booking;
    }catch(error){
        throw new HttpError(404, "Fallo al encontrar by slot");
    }
    
    
};

// A4: guarda la reserva
export const createBooking = async (booking: Booking): Promise<boolean> => {
    try {
        const create = await BookingModel.create(booking);
        return !create;
    } catch (error) {
        throw new HttpError(400, 'No creado');
    }
};

// A5: elimina la reserva; devuelve true si existía y false si no

//A la hora de crear la base de datos se me han creado dos Ids(_id: OBjetID y id) entonces a la hora de
// traerlos trae solo el Id normal pero a la hora de borrar borra por _id lo he comprobado y funciona correctamente 
export const deleteBooking = async (id: string): Promise<boolean> => {
    try{
        const deleted = await BookingModel.findByIdAndDelete(id);
        return deleted !== null
    }catch(error){
        throw new HttpError(400, "No borrado");
    }
    
};
