const API = "http://localhost:3000/api/observaciones";

export const crearObservacion = async (data) => {
  const res = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const json = await res.json();

  if (!res.ok) throw json;

  return json;
};

export const obtenerObservaciones = async (params) => {
  const query = new URLSearchParams(params).toString();

  const res = await fetch(`${API}?${query}`);

  const json = await res.json();

  return json;
};