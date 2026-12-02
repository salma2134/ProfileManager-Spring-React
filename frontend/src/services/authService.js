import { apiRequest } from "./api";

export async function getCurrentUser() {
  return apiRequest("/api/account/me");
}

export async function login(email, password) {
  const data = await apiRequest("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });

  localStorage.setItem("token", data.token);
  localStorage.setItem("userEmail", email);

  try {
    const account = await getCurrentUser();
    const role = account.roles?.includes("ADMIN") ? "ADMIN" : "USER";

    localStorage.setItem("userRole", role);
    return { ...data, role };
  } catch (error) {
    logout();
    throw error;
  }
}

export async function register(userData) {
  return apiRequest("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(userData)
  });
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userRole");
}