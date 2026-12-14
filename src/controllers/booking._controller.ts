import type { Request, Response } from "express";
import * as bookingServices from "../services/booking_services";
import { sendError } from "../utils/http_error";
import { esFechaValida, validarReserva } from "../utils/validaciones";
import type { Filtros, NewBooking } from "../types/padel-interface";

// Mira court._controller.ts como ejemplo.
// Respuestas:  { status: 'OK', data: ... }   |   errores: { status: 'FAILED', data: { error: '...' } }
// Los errores de las capas inferiores se envían con sendError(response, error) dentro del catch.

// TODO A2: GET /bookings -> 200
//   Lee los filtros de request.query (courtId y date) como en workout._controller de CrossFit.
//   TODO B1: si date no es un texto con una fecha válida (esFechaValida), responde 400.
const getAllBookings = async (request: Request, response: Response) => {
    try{
        const {courtId, date} = request.query;
        const filtros: Filtros = {courtId, date} as Filtros;
        
        let bookings = await bookingServices.getAllBookings(filtros);
        response.status(200).send({status: "OK", data: bookings})
    }catch(error){
        response.status(501).send({ status: 'FAILED', data: { error: 'Error falla en el controller' } });
    }
    
};

// TODO A3: GET /bookings/:id -> 200 con la reserva (el 404 lo lanza el servicio)
const getOneBooking = async (request: Request, response: Response) => {
    try{
        const id: string = request.params.id as string;
        const booking = await bookingServices.getOneBooking(id);
        response.status(200).send({ status: 'OK', data: booking });
    }catch(error){
        response.status(501).send({ status: 'FAILED', data: { error: 'TODO A3: getOneBooking' } });
    }
    
};

// TODO A4: POST /bookings -> 201 con la reserva creada
//   const body: NewBooking = request.body ?? {};
//   TODO B1: const error = validarReserva(body); si hay error responde 400 con ese mensaje.
const createOneBooking = async (request: Request, response: Response) => {
    try{
        const body: NewBooking = request.body ?? {};
        
        const respuesta = await bookingServices.createOneBooking(body);
        response.status(200).send({status: "Ok", data: respuesta})
    }catch(error){
        response.status(400).send({status: "Failed", data:{error: "no se ha podido insertar"}})
    }
    
};

// TODO A5: DELETE /bookings/:id -> 204 sin cuerpo (response.status(204).send())
const deleteOneBooking = async (request: Request, response: Response) => {
    try{
        const id: string = request.params.id as string;

        if(!id){
            response.status(400).send({ status: 'FAILED', data: { error: 'ID de Booking no proporcionado' } });
            return;
        }

        const deleted = bookingServices.deleteOneBooking(id);
        if(!deleted) {
            response.status(404).send({ status: 'FAILED', data: { error: 'Booking no encontrado' } });
            return;
        }
        response.status(204).send();
    }catch(error){
        response.status(501).send({ status: 'FAILED', data: { error: 'No se ha podido eliminar' } });
    }
    
};

export {
    getAllBookings,
    getOneBooking,
    createOneBooking,
    deleteOneBooking
};
