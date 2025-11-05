const API = "http://localhost:3000/api";

export function setSession({ token, user }) {
  sessionStorage.setItem("token", token);
  sessionStorage.setItem("user", JSON.stringify(user));
}

export function clearSession(){
  sessionStorage.clear();
}

export async function post(path, body, needAuth=false){
  const headers = { "Content-Type":"application/json" };
  if(needAuth){
    const t = sessionStorage.getItem("token");
    headers["Authorization"] = `Bearer ${t}`;
  }
  const r = await fetch(`${API}${path}`, {
    method:"POST",
    headers,
    body: JSON.stringify(body||{})
  });
  return r;
}

export async function get(path, needAuth=false){
  const headers = {};
  if(needAuth){
    const t = sessionStorage.getItem("token");
    headers["Authorization"] = `Bearer ${t}`;
  }
  const r = await fetch(`${API}${path}`, { headers });
  return r;
}
