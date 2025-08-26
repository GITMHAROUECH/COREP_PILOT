// Service API pour communiquer avec le backend Flask

const API_BASE_URL = 'http://localhost:5000/api'

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      return await response.json()
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  // Phases
  async getPhases() {
    return this.request('/phases')
  }

  async getPhase(id) {
    return this.request(`/phases/${id}`)
  }

  // Tâches
  async getTaches() {
    return this.request('/taches')
  }

  async getTache(id) {
    return this.request(`/taches/${id}`)
  }

  async updateTache(id, data) {
    return this.request(`/taches/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async getTachesByPhase(phaseId) {
    return this.request(`/taches/phase/${phaseId}`)
  }

  // Risques
  async getRisques() {
    return this.request('/risques')
  }

  async getRisque(id) {
    return this.request(`/risques/${id}`)
  }

  // Dashboard
  async getDashboardStats() {
    return this.request('/dashboard/stats')
  }

  // Export
  async exportData() {
    return this.request('/export')
  }
}

export default new ApiService()

