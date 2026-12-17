import type AdminEntity from "../modules/admin/AdminEntity";

const win = window ?? {};
const localStorage = win?.localStorage ?? {};
const cookie = win?.document?.cookie ?? '';
const AUTH_COOKIE_TOKEN = 'XSRF-TOKEN';
const TOKEN_ID = 'utk';
const AUTH_ID = 'admin';

const decodeURIComponent = win?.decodeURIComponent ?? (() => null)
const getSessionToken = () => Promise.resolve(localStorage.getItem(TOKEN_ID));
const setSessionToken = (token: string) => Promise.resolve(localStorage.setItem(TOKEN_ID, token));
const setUser = (admin: AdminEntity) => Promise.resolve(localStorage.setItem(AUTH_ID, JSON.stringify(admin)))

const isLoggedIn = async (): Promise<boolean> => {
    const sessionToken = await getSessionToken();
    return sessionToken === '' || !sessionToken ? false : true;
}

const removeSessionToken = async () => {
    localStorage.removeItem(TOKEN_ID);
    localStorage.removeItem(AUTH_ID);
}

const getUser = async (): Promise<AdminEntity> => {
    return Promise.resolve(
        {...JSON.parse(localStorage?.getItem(AUTH_ID) ?? '{}')}
    )
}

const getCookieToken = () => {
    const cookieArray: string[] = cookie.split("=");
    const cookieTokenIndex = cookieArray.findIndex((item) => item === AUTH_COOKIE_TOKEN);

    return decodeURIComponent(cookieArray[cookieTokenIndex + 1]);
}

export const Auth = {
    isLoggedIn,
    getSessionToken,
    setSessionToken,
    removeSessionToken,
    getUser,
    setUser,
    getCookieToken,
}
