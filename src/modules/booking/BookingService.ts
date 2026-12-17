import { Http } from '../../services/Http';
import type { Response } from '../../types';
import type BookingEntity from './BookingEntity';

const ENDPOINT = '/bookings';

const getAll = (
    params: {
        page: number | string,
        limit?: number,
        email?: string,
    }, 
    signal: AbortSignal
): Promise<Response<BookingEntity[]>> => {
    const searchParams = new URLSearchParams({
        page: params.page.toString()
    })
    if (params.email) searchParams.append('email', params.email);
    return Http.get(`${ENDPOINT}?${searchParams.toString()}`, signal)
}

const getById = (id: number, signal: AbortSignal): Promise<Response<BookingEntity>> => {
    return Http.get(`${ENDPOINT}/${id}`, signal);
}

const create = (payload: string, signal: AbortSignal): Promise<Response<BookingEntity>> => {
    return Http.post(ENDPOINT, payload, signal)
}

const update = (id: number, payload: string, signal: AbortSignal): Promise<Response<BookingEntity>> => {
    return Http.put(`${ENDPOINT}/${id}`, payload, signal)
}
const destroy = (id: number, signal: AbortSignal): Promise<Response<BookingEntity>> => {
    return Http.erase(`${ENDPOINT}/${id}`, signal)
}

export const BookingService = {
    ENDPOINT,
    getAll,
    getById,
    create,
    update,
    destroy
}