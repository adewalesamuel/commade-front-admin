import { Http } from '../../services/Http';
import type { Response } from '../../types';
import type SlotEntity from './SlotEntity';

const ENDPOINT = '/slots';

const getAll = (
    params: {
        page: number | string,
        limit?: number,
    }, 
    signal: AbortSignal
): Promise<Response<SlotEntity[]>> => {
    const searchParams = new URLSearchParams({
        page: params.page.toString()
    })
    return Http.get(`${ENDPOINT}?${searchParams.toString()}`, signal)
}

const getById = (id: number, signal: AbortSignal): Promise<Response<SlotEntity>> => {
    return Http.get(`${ENDPOINT}/${id}`, signal);
}

const create = (payload: string, signal: AbortSignal): Promise<Response<SlotEntity>> => {
    return Http.post(ENDPOINT, payload, signal)
}

const update = (id: number, payload: string, signal: AbortSignal): Promise<Response<SlotEntity>> => {
    return Http.put(`${ENDPOINT}/${id}`, payload, signal)
}
const destroy = (id: number, signal: AbortSignal): Promise<Response<SlotEntity>> => {
    return Http.erase(`${ENDPOINT}/${id}`, signal)
}

export const SlotService = {
    ENDPOINT,
    getAll,
    getById,
    create,
    update,
    destroy
}