import { apiRequest } from "./api";

export function getProfiles() {
  return apiRequest("/api/profiles");
}

export function createProfile(profile) {
  return apiRequest("/api/profiles", {
    method: "POST",
    body: JSON.stringify(profile)
  });
}

export function updateProfile(id, profile) {
  return apiRequest(`/api/profiles/${id}`, {
    method: "PUT",
    body: JSON.stringify(profile)
  });
}

export function deleteProfile(id) {
  return apiRequest(`/api/profiles/${id}`, {
    method: "DELETE"
  });
}