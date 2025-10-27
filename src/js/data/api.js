const BASE_URL = "https://notes-api.dicoding.dev/v2";

const ambilCatatan = async () => {
  const response = await fetch(`${BASE_URL}/notes`);
  const responseJson = await response.json();

  if (responseJson.status !== "success") {
    throw new Error(responseJson.message);
  }
  return responseJson.data;
};

const buatCatatan = async (catatan) => {
  const response = await fetch(`${BASE_URL}/notes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(catatan),
  });
  const responseJson = await response.json();

  if (responseJson.status !== "success") {
    throw new Error(responseJson.message);
  }
  return responseJson.data;
};

const hapusCatatan = async (id) => {
  const response = await fetch(`${BASE_URL}/notes/${id}`, {
    method: "DELETE",
  });
  const responseJson = await response.json();

  if (responseJson.status !== "success") {
    throw new Error(responseJson.message);
  }
  return responseJson.message;
};

const arsipkanCatatan = async (id) => {
  const response = await fetch(`${BASE_URL}/notes/${id}/archive`, {
    method: "POST",
  });
  const responseJson = await response.json();

  if (responseJson.status !== "success") {
    throw new Error(responseJson.message);
  }
  return responseJson.message;
};

const batalArsipCatatan = async (id) => {
  const response = await fetch(`${BASE_URL}/notes/${id}/unarchive`, {
    method: "POST",
  });
  const responseJson = await response.json();

  if (responseJson.status !== "success") {
    throw new Error(responseJson.message);
  }
  return responseJson.message;
};

const ambilCatatanArsip = async () => {
  const response = await fetch(`${BASE_URL}/notes/archived`);
  const responseJson = await response.json();

  if (responseJson.status !== "success") {
    throw new Error(responseJson.message);
  }
  return responseJson.data;
};

export {
  ambilCatatan,
  buatCatatan,
  hapusCatatan,
  arsipkanCatatan,
  batalArsipCatatan,
  ambilCatatanArsip,
};
