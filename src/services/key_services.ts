import { traeApi } from "../database/adaptador";
import { HttpError } from "../utils/http_error";
// import { createHash, randomBytes } from "node:crypto";
// import { v4 as uuid } from "uuid";
// import { createApiKey, loadApiKeyByHash } from "../database/adaptador";   // ya están hechas

// TODO C2: genera una clave segura con randomBytes (por ejemplo "pd_" + 32 bytes en base64url),
//   guarda en la base de datos SOLO su hash SHA-256 (createApiKey) y devuelve la clave en claro.
//   Un ApiKey es: { id: uuid(), name, keyHash, prefix: primeros 7 caracteres de la clave, active: true, createdAt: ISO }
const createOneApiKey = async (name: string): Promise<string> => {
    throw new HttpError(501, "TODO C2: createOneApiKey");
};

// TODO C3: calcula el hash SHA-256 de la clave recibida y devuelve true si existe una clave activa con ese hash
const checkApiKey = async (key: string): Promise<boolean> => {
    throw new HttpError(501, "TODO C3: checkApiKey");
};

const loadApi = (): string => {
    try {
        return traeApi();
    } catch (error) {
        throw new HttpError(404, 'Error la key no es correcta');
    }
};

export {
    createOneApiKey,
    checkApiKey,
    loadApi
};
