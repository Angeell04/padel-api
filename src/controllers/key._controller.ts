import type { Request, Response } from "express";
import { loadApi } from "../services/key_services";
// import * as keyServices from "../services/key_services";
// import { sendError } from "../utils/http_error";

// TODO C1: POST /keys con el cuerpo { "name": "Mi app" }
//   - name: texto de 3 a 50 caracteres (si no, 400 con un mensaje claro)
//   - responde 201 con { status: 'OK', data: { apiKey, aviso: 'Guárdala ahora: no se volverá a mostrar' } }
const createKey = async (request: Request, response: Response) => {
    response.status(501).send({ status: 'FAILED', data: { error: 'TODO C1: createKey' } });
};

const getApiKey = (_request: Request, response: Response): void => {
    const api: string = loadApi();
    response.send({ status: "OK", data: api });
};

export {
    createKey,
    getApiKey
};
