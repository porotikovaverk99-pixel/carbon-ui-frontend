const BASE_URL = '/rest/v1';

async function request(endpoint, method = 'GET', data = null, headers = {}) {
  const defaultHeaders = {
    'Content-Type': 'application/json',
    ...headers, // Merge custom headers
  };

  const options = {
    method,
    headers: defaultHeaders,
  };

  if (data && method !== 'GET') {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, options);

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    try {
      return await response.json();
    } catch (error) {
      console.error("Error parsing JSON:", error);
      throw new Error(`API request failed: Invalid JSON response`);
    }

  } catch (err) {
      throw new Error(`API request failed: ${err}`);
  }
}

export const api = {
  modules: {
    getAll: () => request('/modules', 'GET', null, { 'Authorization': `Bearer ${"1"}` }),
  },
  sensors: {
    getAll: () => request('/sensor-types', 'GET', null, { 'Authorization': `Bearer ${"1"}` }),
  },
  cameras: {
    getAll: () => request('/camera-types', 'GET', null, { 'Authorization': `Bearer ${"1"}` }),
  },
  batteries: {
    getAll: () => request('/battery-types', 'GET', null, { 'Authorization': `Bearer ${"1"}` }),
  },
};