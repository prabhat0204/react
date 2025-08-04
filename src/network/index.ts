import { fetchData, postData } from '../services/apiService';

export const fetchDataHandler = async (url) => {
  try {
    const response = await fetchData(url);
    return response;
  } catch (error) {
    throw new Error('Error fetching data: ' + error.message);
  }
};

export const postDataHandler = async (url, data) => {
  try {
    const response = await postData(url, data);
    return response;
  } catch (error) {
    throw new Error('Error posting data: ' + error.message);
  }
};