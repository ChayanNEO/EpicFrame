import axios from 'axios';
const URL = 'http://localhost:8000/api';

export const addUser = async (data) =>{
    try{
        return await axios.post(`${URL}/add`, data);
    }catch(error){
        console.log("Error While Calling API", error);
    }
}

export const getUsers = async () =>{
    try {
        return await axios.get(`${URL}/all`);  
    } catch (error) {
        console.log("Error While Fetch Data", error);
    }
}