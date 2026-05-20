import axios from "axios";

 export const adminApi = axios.create({
   // baseURL: 'http://192.168.3.159:1025/api/admin/',
   baseURL:'http://192.168.1.7:1025/api/admin/',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  export const adminApiWithToken = axios.create({
    //baseURL: 'http://192.168.3.159:1025/api/admin/',
    baseURL:'http://192.168.1.7:1025/api/admin',

    headers: {
      'Content-Type': 'application/json',
    },
  });
  adminApiWithToken.interceptors.request.use(config=>{
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `bearer ${token}`;
    }
    return config;
  },
  error=>{
return Promise.reject(error);
  }
  )


// export const studentApi = axios.create({
//     baseURL: 'http://192.168.1.15:1025/api/student/'
// })

// export const adminApi = axios.create({
//   baseURL: 'http://192.168.1.13:1025/api/admin/'
// });
// export const studentApi = axios.create({
//   baseURL: 'http://192.168.1.13:1025/api/student/'
// })


