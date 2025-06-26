import axios from 'axios';

const axiosPublic = axios.create({
  // baseURL:"http://localhost:5000"
  baseURL:"https://library-management-server-production.up.railway.app"
})
const useAxiosPublic = () => {
  return axiosPublic;
}
export default useAxiosPublic;