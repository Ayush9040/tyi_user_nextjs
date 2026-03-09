import axios from 'axios';

const setDefaultHeaders = (key: string, token?: string) => {
    if (token) {
        axios.defaults.headers.common[key] = token;
    } else {
        delete axios.defaults.headers.common[key];
    }
};

export default setDefaultHeaders;
