import { Toaster } from '../libs/toaster';
import { type ErrorObject, type ResponseError } from '../types';
import { Utils } from '../utils';

const HOST = 'http://10.0.2.2';
const PORT = '8000';
const ROOT_PATH  = '/api';
export const URL = import.meta.env.VITE_APP_HOST_URL ?? `${HOST}:${PORT}`;

const getHeaders = async () => {
    const sessionToken = await Utils.Auth.getSessionToken();

    return (new Headers({
        'Content-type': 'application/json',
        'Accept': 'application/json',
        'Connection': 'keep-alive',
        'Authorization': `Bearer ${sessionToken}`,
    }));
}
const getFormDataHeaders = async () => {
    const sessionToken = await Utils.Auth.getSessionToken();

    return (new Headers({
        'Accept': 'application/json',
        'Authorization': `Bearer ${sessionToken}`,
    }));
}

const get = async <T>(
    endpoint: string,
    signal: AbortSignal,
    hostUrl = `${URL}${ROOT_PATH}`): Promise<T> => {
    const headers = await getHeaders();

    return new Promise((resolve, reject) => {
        fetch(`${hostUrl}${endpoint}`, {
            headers,
            signal,
        })
        .then(response => {
            if (!response.ok) {return reject(getErrorObject(response));}
            if (response.status === 204) {return Promise.resolve(true)};
            return response.json();
        })
        .then(result => resolve(result))
        .catch(error => reject(error))
    })
}

const _get = async <T>(
    endpoint: string,
    signal: AbortSignal,
    hostUrl = `${URL}${ROOT_PATH}`): Promise<T> => {
    const headers = await getHeaders();

    return new Promise((resolve, reject) => {
        fetch(`${hostUrl}${endpoint}`, {
            headers,
            signal,
        })
        .then(response => {
            if (!response.ok) {return reject(getErrorObject(response));}
            return response.json();
        })
        .then(result => resolve(result))
        .catch(error => reject(error))
    })
}

const post = async <T>(
    endpoint: string,
    body = '',
    signal: AbortSignal,
    hostUrl: string = `${URL}${ROOT_PATH}`): Promise<T> => {
    const headers = await getHeaders();

    return new Promise((resolve, reject) => {
        fetch(`${hostUrl}${endpoint}`,
        {
            headers,
            body,
            signal,
            method:'post',
        })
        .then(response => {
            if (!response.ok) {return reject(getErrorObject(response));}
            return response.json();
        })
        .then(result => resolve(result))
        .catch(error => reject(error))
    })
}
const postFormData = async <T>(
    endpoint: string,
    body: FormData,
    signal: AbortSignal,
    hostUrl: string = `${URL}${ROOT_PATH}`): Promise<T> => {
    const headers = await getFormDataHeaders();

    return new Promise((resolve, reject) => {
        fetch(`${hostUrl}${endpoint}`,
        {
            headers,
            body,
            signal,
            method:'post',
        })
        .then(response => {
            if (!response.ok) {return reject(getErrorObject(response));}
            return response.json();
        })
        .then(result => resolve(result))
        .catch(error => reject(error))
    })
}

const put = async <T>(
    endpoint: string,
    body = '',
    signal: AbortSignal,
    hostUrl: string = `${URL}${ROOT_PATH}`): Promise<T> => {
    const headers = await getHeaders();

    return new Promise((resolve, reject) => {
        fetch(`${hostUrl}${endpoint}`,
        {
            headers,
            body,
            signal,
            method:'put',
        })
        .then(response => {
            if (!response.ok) {return reject(getErrorObject(response));}
            Toaster.showSuccess("Modification effectuée avec success!");
            return response.json();
        })
        .then(result => resolve(result))
        .catch(error => reject(error))
    })
}

const erase = async <T>(
    endpoint: string,
    signal: AbortSignal,
    hostUrl = `${URL}${ROOT_PATH}`): Promise<T> => {
    const headers = await getHeaders();

    return new Promise((resolve, reject) => {
        fetch(`${hostUrl}${endpoint}`,
        {
            headers,
            signal,
            method:'delete',
        })
        .then(response => {
            if (!response.ok) {
                Toaster.showError("Erreur l'ors de la suppréssion");
                return reject(getErrorObject(response));
            }
            Toaster.showSuccess("Suppression effectuée avec success!");
            return response.json();
        })
        .then(result => resolve(result))
        .catch(error => reject(error))
    })
}

const getResponseErrors = (response: Response): Promise<string[]> => {
    return new Promise((resolve, reject) => {
        if (!response) {reject(null);}

        response.json().then((result: ResponseError) => {
            console.log(result);
            const errorMessages = [];

            if (!result.errors || Object.keys(result?.errors).length < 1) {;
                errorMessages.push(result.message);
            } else {
                if (typeof result.errors == 'string') {
                    errorMessages.push(result.errors)
                } else {
                    for (const error in result.errors) {
                        errorMessages.push(result.errors[error]);
                    }
                }
            }

            resolve(errorMessages as string[]);
        });
    })
}

const getErrorObject = (response: Response): ErrorObject => {
    return {
        status: response.status,
        messages: getResponseErrors(response),
    }
}

export const Http = {
    get,
    _get,
    post,
    put,
    erase,
    postFormData,
}