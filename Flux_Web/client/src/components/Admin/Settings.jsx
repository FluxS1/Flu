import { useState, useEffect } from 'react'
import { Save } from 'lucide-react'
import { adminAPI } from '../../utils/api'
import toast from 'react-hot-toast'

export default function Settings() {
  const [settings, setSettings] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    try {
      const response = await adminAPI.getSettings()
      const settingsObj = response.data.reduce((acc, setting) => {
        acc[setting.key] = setting.value
        return acc
      }, {})
      setSettings(settingsObj)
    } catch (error) {
      toast.error('Failed to load settings')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (key, value) => {
    try {
      await adminAPI.updateSetting(key, value)
      toast.success('Setting updated')
    } catch (error) {
      toast.error('Failed to update setting')
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-slate-400">Configure site settings</p>
      </div>

      <div className="glass rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Contact Settings</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-2">Telegram Contact URL</label>
            <input
              type="text"
              defaultValue={settings.telegram_contact || 'https://t.me/Flux_s'}
              onBlur={(e) => handleSave('telegram_contact', e.target.value)}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm mb-2">Instagram Contact URL</label>
            <input
              type="text"
              defaultValue={settings.instagram_contact || 'https://instagram.com/flux__store'}
              onBlur={(e) => handleSave('instagram_contact', e.target.value)}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
