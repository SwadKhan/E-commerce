import auth from './firebase_init';

// fetch() that proves to the API who is signed in.
const authFetch = async (url, options = {}) => {
    await auth.authStateReady();
    const token = await auth.currentUser?.getIdToken();
    return fetch(url, {
        ...options,
        headers: {
            ...options.headers,
            ...(token && { Authorization: `Bearer ${token}` }),
        },
    });
};

export default authFetch;
