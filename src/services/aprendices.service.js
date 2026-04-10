export const obtenerAprendices = async () => {
  const res = await fetch("http://localhost:3000/api/aprendices");
  const data = await res.json();
  return data;
};