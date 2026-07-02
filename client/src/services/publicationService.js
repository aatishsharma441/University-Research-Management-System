import axios from 'axios';

const API_URL = 'http://localhost:5000/api/publications/';

// Create new publication
const createPublication = async (publicationData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      // if it has files, axios usually handles FormData boundary automatically
    },
  };

  const response = await axios.post(API_URL, publicationData, config);
  return response.data;
};

// Get user publications
const getPublications = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Delete user publication
const deletePublication = async (id, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.delete(API_URL + id, config);
  return response.data;
};

const publicationService = {
  createPublication,
  getPublications,
  deletePublication,
};

export default publicationService;
