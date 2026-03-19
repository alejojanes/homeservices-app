export const api = async (endpoint, method = "GET", body) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`http://192.168.1.14:8080${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body ? JSON.stringify(body) : undefined,
  });


  // 🚨 Manejo correcto
  if (!response.ok) {
    const text = await response.text(); // 👈 importante
    console.error("ERROR EN LA PETICION:", text);
    throw new Error(`HTTP ${response.status}`);
  }

  // 🔥 evitar crash si no hay body
  const text = await response.text();
  return text ? JSON.parse(text) : null;
};