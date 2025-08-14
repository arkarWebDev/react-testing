export async function fetchData() {
  const res = await fetch("https://api.codehubmm.com/users");
  const data = res.json();
  return data;
}
