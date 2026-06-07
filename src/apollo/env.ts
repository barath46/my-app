export function getGraphqlUrl() {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL;

  if (!apiUrl) {
    throw new Error('EXPO_PUBLIC_API_URL is not set');
  }

  return `${apiUrl}/graphql`;
}

export function shouldEnableMockLink() {
  return false && process.env.EXPO_PUBLIC_ENV_NAME === 'staging';
}
