const AUTH_KEY = 'isAuthed';

export function isAuthed() {
  return localStorage.getItem(AUTH_KEY) === 'true';
}

export function login(username, password) {

  if (username === 'Admin' && password === '12345') {
    localStorage.setItem(AUTH_KEY, 'true');
    return { ok: true };
  }
  return { ok: false, message: "Ім'я користувача або пароль введені не вірно" };
}

export function logout() {
  localStorage.removeItem(AUTH_KEY);
}
