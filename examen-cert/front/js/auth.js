import { post, setSession, clearSession } from "./api.js";

/** Pinta estado de sesión (usuario, botones login/logout) */
export function renderAuthUI(){
  const user = JSON.parse(sessionStorage.getItem("user") || "null");
  const tag  = document.getElementById("userTag");
  const btnLogin  = document.getElementById("btnLogin");
  const btnLogout = document.getElementById("btnLogout");

  if (tag) tag.textContent = user ? (user.account || "Usuario") : "Invitado";
  if (btnLogin && btnLogout) {
  // Oculta ambos al iniciar
  btnLogin.classList.remove("show");
  btnLogout.classList.remove("show");

  // Si hay usuario logueado → muestra logout
  if (user) {
    btnLogout.classList.add("show");
  } else {
    btnLogin.classList.add("show");
  }
}

}

/** Login directo (usado por el modal) */
export async function doLogin(account, password){
  const r = await post("/auth/login", { account, password });
  const data = await r.json();

  if(!r.ok){
    throw new Error(data.message || "Credenciales inválidas");
  }

  setSession(data);                 // guarda token y user en sessionStorage
  Swal.fire("Listo", "Acceso permitido", "success");
  renderAuthUI();
  return data;
}

/** Logout */
export function doLogout(){
  clearSession();
  renderAuthUI();
  Swal.fire("Sesión cerrada", "", "info");
}

/** Abre el modal de login en SweetAlert2 */
export function openLoginModal(){
  Swal.fire({
  title: "Iniciar sesión",
  width: 600, // 🔹 aumenta el ancho del modal (antes era 500px aprox.)
  padding: "1.5em",
  html: `
    <div style="text-align:left; max-width:520px; margin:auto;">
      <label style="display:block;margin:6px 0 4px 0;font-weight:600;">Cuenta</label>
      <input id="sw-account" class="swal2-input" placeholder="kevin" style="width:100%;">

      <label style="display:block;margin:8px 0 4px 0;font-weight:600;">Password</label>
      <div style="display:flex;gap:6px;align-items:center;">
        <input id="sw-password" class="swal2-input" type="password" placeholder="123" style="flex:1">
        <button id="sw-toggle" class="swal2-confirm swal2-styled" style="background:#6b7280;width:45px;">👁</button>
      </div>
    </div>
  `,
  focusConfirm: false,
  showCancelButton: true,
  confirmButtonText: "Entrar",
  cancelButtonText: "Cancelar",
  allowOutsideClick: false,
  customClass: {
    popup: "login-modal"
  },
  didOpen: () => {
    const $acc = document.getElementById("sw-account");
    const $pwd = document.getElementById("sw-password");
    const $tog = document.getElementById("sw-toggle");
    $acc?.focus();

    [$acc, $pwd].forEach(i => i && i.addEventListener("keydown", e=>{
      if(e.key === "Enter") Swal.clickConfirm();
    }));

    $tog?.addEventListener("click", e=>{
      e.preventDefault();
      if ($pwd) $pwd.type = $pwd.type === "password" ? "text" : "password";
    });
  },
  preConfirm: async () => {
    const account  = document.getElementById("sw-account")?.value?.trim();
    const password = document.getElementById("sw-password")?.value || "";
    if(!account || !password){
      Swal.showValidationMessage("Escribe tu cuenta y contraseña");
      return false;
    }
    try{
      Swal.showLoading();
      await doLogin(account, password);
    }catch(err){
      Swal.showValidationMessage(err.message || "Credenciales inválidas");
      return false;
    }
  }
});

}
