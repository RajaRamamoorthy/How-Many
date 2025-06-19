import api from '../api/api';

export async function fetchEuphemism(): Promise<string> {
  try {
    const res = await api.get('/api/euphemism');
    return res.data.line as string;
  } catch (err) {
    console.error('Euphemism fetch failed', err);
    return 'Classification pending further review.';
  }
}
