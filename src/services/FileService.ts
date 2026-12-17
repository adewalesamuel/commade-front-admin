import type { FileResponse } from '../types';
import { Http } from './Http';

const  ENPOINTS = {
    File: '/upload',
    FileDoc: '/upload-file',
};

const store = (payload: FormData, signal: AbortSignal): Promise<FileResponse> => {
    return Http.postFormData(ENPOINTS.File, payload, signal)
}

const storeDoc = (payload: FormData, signal: AbortSignal): Promise<FileResponse> => {
    return Http.postFormData(ENPOINTS.FileDoc, payload, signal)
}

export const FileService = {
    store,
    storeDoc
}