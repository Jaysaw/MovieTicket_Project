export const getUsers = () => {
    return JSON.parse(localStorage.getItem("users")) || [];
};

export const saveUsers = (users) => {
    localStorage.setItem("users", JSON.stringify(users));
};

export const setLoggedInUser = (user) => {
    localStorage.setItem("loggedInUser", JSON.stringify(user));
};

export const getLoggedInUser = () => {
    return JSON.parse(localStorage.getItem("loggedInUser"));
};

export const logoutUser = () => {
    localStorage.removeItem("loggedInUser");
};
