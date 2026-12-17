import axios from 'axios'

const api = axios.create({ baseURL: '/api/incidents', timeout: 15000 })
export const incidentsApi = {
  async list(params, signal) {
    return (await api.get('', { params, signal })).data
  },
  async stats(signal) {
    return (await api.get('/stats', { signal })).data
  },
  async create(incident) {
    return (await api.post('', incident)).data
  },
  async update(id, incident) {
    return (await api.patch('/' + encodeURIComponent(id), incident)).data
  },
  async remove(id) {
    await api.delete('/' + encodeURIComponent(id))
  },
}
export function errorMessage(error) {
  const message = error.response?.data?.error || error.response?.data?.message
  return typeof message === 'string' ? message : error.message || 'Something went wrong.'
}
