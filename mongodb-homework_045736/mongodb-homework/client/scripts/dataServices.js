const baseURL = "http://localhost:3000/member"; // Write down the base URL of the created API.

const getAllUser = async () => {
  try {
    const response = await fetch(baseURL);
    const data = await response.json();
    return data;
  } catch (error) {
    return error;
  }
};

const createUser = async (userData) => {
  try {
    const response = await fetch(baseURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    if (!response.ok) {
      throw new Error("Failed to add user"); // handle server errors
    }
    const newMember = await response.json();
    return { res: newMember, error: null };
  } catch (err) {
    return { res: null, error: err };
  }
};

const deleteUser = async (id) => {
  try {
    const response = await fetch(`${baseURL}/${id}`, {
      method: "DELETE",
    });
    return { res: response, error: null };
  } catch (err) {
    return { res: null, error: err };
  }
};

createUser();

export { getAllUser, deleteUser, createUser };
