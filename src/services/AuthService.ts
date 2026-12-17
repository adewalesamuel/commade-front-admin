import type AdminEntity from "../modules/admin/AdminEntity";
import type { Response } from "../types";
import { Http } from "./Http";


const  ENPOINTS = {
    LOGIN: '/login',
} as const;


const login = (payload: string, signal: AbortSignal): Promise<Response<AdminEntity> & Partial<{token: string}>> => {
    return Http.post(ENPOINTS.LOGIN, payload, signal)

}

export const AuthService = {
    login,
}