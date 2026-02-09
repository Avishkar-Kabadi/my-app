export const validate = (
    name: string,
    email: string,
    password: string,
    confirmPassword: string,
    type: 'login' | 'register'
): string | null => {

    if (type === 'login') {
        if (!email || !password) return "All fields are required";
        if (!/\S+@\S+\.\S+/.test(email)) return "Invalid email address";
        if (password.length < 6) return "Password must be at least 6 characters";
        return null; // all good
    }

    if (type === 'register') {
        if (!name || !email || !password || !confirmPassword)
            return "All fields are required";
        if (name.length < 3) return "Name must be at least 3 characters";
        if (!/\S+@\S+\.\S+/.test(email)) return "Invalid email address";
        if (password.length < 6) return "Password must be at least 6 characters";
        if (password !== confirmPassword) return "Passwords do not match";
        return null; // all good
    }

    return null;
};
