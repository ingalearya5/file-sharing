import axios from "axios";

const API_URL = "http://localhost:8000";

const headers = {
  "content-Type": "multipart/form-data",
};

export const getSignedUrl = async () => {
  try {
    const response = await axios.get(`${API_URL}/image-url`);
    // console.log("this is response - ", response.data.url);
    return response.data.url;
  } catch (error) {
    console("error while calling api", error.message);
    return error.response.data;
  }
};

export const uploadFile = async (url, file) => {
  try {
    const response = await axios.put(url, file, {
      headers: {
        "Content-Type": file.type,
      },
    });

    return response;
  } catch (error) {
    console.log("error while uploading", error.message);
  }
};
