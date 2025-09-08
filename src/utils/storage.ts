export const setSessionStorage = (val: number) => {
    sessionStorage.setItem("user", JSON.stringify(val));
};

export const getSessionStorage = () => {
    return sessionStorage.getItem("user")
}