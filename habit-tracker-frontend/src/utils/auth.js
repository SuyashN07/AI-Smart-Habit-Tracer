export function isLoggedin() {
    const token = localStorage.getItem('token');
    return !! token;
}