import { getUsers, saveUsers, setLoggedInUser } from "./localStorage";

export const registerUser = (name, email, password) => {
    const users = getUsers();

    const userExists = users.find((u) => u.email === email);
    if (userExists) {
        return { success: false, message: "User already exists" };
    }

    const newUser = { name, email, password };
    users.push(newUser);
    saveUsers(users);

    return { success: true };
};

export const loginUser = (email, password) => {
    const users = getUsers();

    const user = users.find(
        (u) => u.email === email && u.password === password
    );

    if (!user) {
        return { success: false, message: "Invalid credentials" };
    }

    setLoggedInUser(user);
    return { success: true };
};
