const STORAGE_KEY = "cyra_labs_auth";
function verificationKey() {
    const user = getAuthUser();
    return user ? `cyra_labs_verification_${user.email}` : "cyra_labs_verification";
}
const USERS_KEY = "cyra_labs_users";
const DEFAULT_USERS = [
    {
        email: "akshay@cyralabs.io",
        password: "akshay",
        name: "Akshay",
        firstName: "Akshay",
        lastName: "",
    },
];
function getUsers() {
    try {
        const raw = localStorage.getItem(USERS_KEY);
        if (!raw)
            return DEFAULT_USERS;
        let stored = JSON.parse(raw);
        // Filter out any old default accounts from local storage
        const oldDefaults = ["abhi@pixels.studio", "karthik@wbp.dev", "mohan@wbp.dev"];
        stored = stored.filter((u) => !oldDefaults.includes(u.email));
        // Ensure default users are always present
        for (const def of DEFAULT_USERS) {
            if (!stored.some((u) => u.email === def.email)) {
                stored.push(def);
            }
        }
        return stored;
    }
    catch {
        return DEFAULT_USERS;
    }
}
function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
export function signup(firstName, lastName, email, password) {
    const users = getUsers();
    if (users.some((u) => u.email === email))
        return false;
    const name = `${firstName} ${lastName}`.trim();
    users.push({ email, password, name, firstName, lastName });
    saveUsers(users);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ email, name, firstName, lastName }));
    return true;
}
export function login(email, password) {
    const users = getUsers();
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user)
        return false;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
        email: user.email,
        name: user.name,
        firstName: user.firstName,
        lastName: user.lastName,
    }));
    return true;
}
export function logout() {
    localStorage.removeItem(STORAGE_KEY);
}
export function getAuthUser() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw)
            return null;
        return JSON.parse(raw);
    }
    catch {
        return null;
    }
}
export function isAuthenticated() {
    return getAuthUser() !== null;
}
export function getVerificationState() {
    try {
        const raw = localStorage.getItem(verificationKey());
        if (!raw)
            return { step: 0 };
        return JSON.parse(raw);
    }
    catch {
        return { step: 0 };
    }
}
export function saveVerificationState(state) {
    localStorage.setItem(verificationKey(), JSON.stringify(state));
    window.dispatchEvent(new CustomEvent("verification-changed"));
}
export function isVerified() {
    return getVerificationState().step === 2;
}
