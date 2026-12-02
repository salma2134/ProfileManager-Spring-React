const GRAPHQL_URL = "http://localhost:8080/graphql";

async function graphqlRequest(query, variables = {}) {
  const token = localStorage.getItem("token");

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify({ query, variables })
  });

  const result = await response.json();

  if (!response.ok || result.errors) {
    throw new Error(
      result.errors?.[0]?.message || "Erreur lors de la requête GraphQL"
    );
  }

  return result.data;
}

export function getUsers() {
  return graphqlRequest(`
    query {
      users {
        id
        email
        enabled
        firstName
        lastName
        phone
      }
    }
  `).then(data => data.users);
}

export function createUser(user) {
  return graphqlRequest(`
    mutation CreateUser($input: CreateUserInput!) {
      createUser(input: $input) {
        id
        email
        enabled
        firstName
        lastName
        phone
      }
    }
  `, { input: user }).then(data => data.createUser);
}

export function updateUser(id, user) {
  return graphqlRequest(`
    mutation UpdateUser($id: ID!, $input: UpdateUserInput!) {
      updateUser(id: $id, input: $input) {
        id
        email
        enabled
        firstName
        lastName
        phone
      }
    }
  `, { id: String(id), input: user }).then(data => data.updateUser);
}

export function deleteUser(id) {
  return graphqlRequest(`
    mutation DeleteUser($id: ID!) {
      deleteUser(id: $id)
    }
  `, { id: String(id) }).then(data => data.deleteUser);
}