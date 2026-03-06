'use client'

import { useState } from 'react'

export default function Home() {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    programme: 'Global BBA'
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [signatureCount, setSignatureCount] = useState<number | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const res = await fetch('/api/sign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const data = await res.json()

      if (res.ok) {
        setMessage('✅ Merci ! Votre signature a été enregistrée.')
        setFormData({ nom: '', prenom: '', email: '', programme: 'Global BBA' })
        fetchCount()
      } else {
        setMessage('❌ ' + (data.error || 'Une erreur est survenue'))
      }
    } catch (error) {
      setMessage('❌ Erreur de connexion')
    } finally {
      setLoading(false)
    }
  }

  const fetchCount = async () => {
    try {
      const res = await fetch('/api/count')
      const data = await res.json()
      if (res.ok) setSignatureCount(data.count)
    } catch (error) {
      console.error('Erreur fetch count:', error)
    }
  }

  // Fetch count on mount
  if (signatureCount === null) {
    fetchCount()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              🎵 Vibe Coding à NEOMA
            </h1>
            <p className="text-lg text-gray-600">
              Des ateliers gratuits avec <span className="font-semibold">Martin Bonan</span>
            </p>
          </div>

          {/* Description */}
          <div className="bg-purple-50 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-purple-900 mb-3">
              C'est quoi le Vibe Coding ?
            </h2>
            <p className="text-gray-700 mb-3">
              Le vibe coding combine <strong>créativité</strong>, <strong>musique</strong> et <strong>programmation en temps réel</strong>. 
              Une approche innovante pour apprendre le code de manière artistique et immersive.
            </p>
            <p className="text-gray-700">
              <strong>Martin Bonan</strong>, expert reconnu, propose d'animer des ateliers gratuits à NEOMA. 
              Pour convaincre l'administration, nous avons besoin de vos signatures !
            </p>
          </div>

          {/* Counter */}
          {signatureCount !== null && (
            <div className="text-center mb-6">
              <div className="inline-block bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-3 rounded-full text-xl font-bold">
                {signatureCount} signature{signatureCount > 1 ? 's' : ''}
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom *
                </label>
                <input
                  type="text"
                  required
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Dupont"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Prénom *
                </label>
                <input
                  type="text"
                  required
                  value={formData.prenom}
                  onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Marie"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email NEOMA *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="prenom.nom@neoma-bs.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Programme *
              </label>
              <select
                required
                value={formData.programme}
                onChange={(e) => setFormData({ ...formData, programme: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="Global BBA">Global BBA</option>
                <option value="PGE">Programme Grande École</option>
                <option value="MSc">MSc</option>
                <option value="MBA">MBA</option>
                <option value="Autre">Autre</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Envoi...' : '✍️ Je signe la pétition'}
            </button>

            {message && (
              <div className={`text-center p-3 rounded-lg ${
                message.includes('✅') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
              }`}>
                {message}
              </div>
            )}
          </form>

          {/* Footer */}
          <div className="mt-8 text-center text-sm text-gray-500">
            <p>Initiative proposée par Mathieu Askamp</p>
            <p className="mt-1">NEOMA Business School - Reims</p>
          </div>
        </div>
      </div>
    </div>
  )
}
