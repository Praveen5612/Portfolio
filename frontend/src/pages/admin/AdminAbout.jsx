import { useEffect, useState } from 'react'
import { PlusIcon, PencilIcon, TrashIcon, ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/outline'
import { motion } from 'motion/react'
import toast from 'react-hot-toast'
import { resumeApi } from '../../services/resume.api.js'
import { servicesApi } from '../../services/services.api.js'
import { settingsApi } from '../../services/settings.api.js'

const SERVICE_ICONS = ['code', 'server', 'cloud', 'cpu', 'layout', 'chart', 'lock', 'database']

/** Tags arrive as an array (JSONB), but tolerate a JSON string too. */
const asList = (v) => {
  if (Array.isArray(v)) return v
  try { const parsed = JSON.parse(v || '[]'); return Array.isArray(parsed) ? parsed : [] } catch { return [] }
}

/**
 * Everything the About page shows besides experience and the resume PDF.
 * Each list tab: fields of the form, how a row is summarised, and its API calls.
 */
const TABS = {
  education: {
    label: 'Education',
    noun: 'education entry',
    plural: 'education entries',
    fields: [
      { key: 'institution', label: 'Institution', required: true },
      { key: 'degree', label: 'Degree', required: true, placeholder: 'B.Tech.' },
      { key: 'field_of_study', label: 'Field of study', placeholder: 'Computer Science (AI/ML)' },
      { key: 'start_year', label: 'Start year', half: true, placeholder: '2020' },
      { key: 'end_year', label: 'End year', half: true, placeholder: '2024' },
      { key: 'gpa', label: 'GPA / grade', half: true },
      { key: 'sort_order', label: 'Sort order', type: 'number', half: true },
    ],
    title: (r) => `${r.degree}${r.field_of_study ? `, ${r.field_of_study}` : ''}`,
    sub: (r) => [r.institution, [r.start_year, r.end_year].filter(Boolean).join(' – '), r.gpa].filter(Boolean).join(' · '),
    api: {
      list: () => resumeApi.getEducation(),
      create: (d) => resumeApi.createItem('education', d),
      update: (id, d) => resumeApi.updateItem('education', id, d),
      remove: (id) => resumeApi.deleteItem('education', id),
    },
  },
  certifications: {
    label: 'Certifications',
    noun: 'certification',
    plural: 'certifications',
    fields: [
      { key: 'title', label: 'Title', required: true },
      { key: 'issuer', label: 'Issuer', required: true, placeholder: 'Coursera, AWS…' },
      { key: 'issue_date', label: 'Issued', half: true, placeholder: '2024' },
      { key: 'sort_order', label: 'Sort order', type: 'number', half: true },
      { key: 'credential_url', label: 'Credential URL', type: 'url', placeholder: 'https://…' },
    ],
    title: (r) => r.title,
    sub: (r) => [r.issuer, r.issue_date].filter(Boolean).join(' · '),
    api: {
      list: () => resumeApi.getCertifications(),
      create: (d) => resumeApi.createItem('certifications', d),
      update: (id, d) => resumeApi.updateItem('certifications', id, d),
      remove: (id) => resumeApi.deleteItem('certifications', id),
    },
  },
  achievements: {
    label: 'Achievements',
    noun: 'achievement',
    plural: 'achievements',
    fields: [
      { key: 'title', label: 'Title', required: true, placeholder: 'Hackathon winner' },
      { key: 'organization', label: 'Organization' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'year', label: 'Year', half: true },
      { key: 'sort_order', label: 'Sort order', type: 'number', half: true },
    ],
    title: (r) => r.title,
    sub: (r) => [r.organization, r.year].filter(Boolean).join(' · '),
    api: {
      list: () => resumeApi.getAchievements(),
      create: (d) => resumeApi.createItem('achievements', d),
      update: (id, d) => resumeApi.updateItem('achievements', id, d),
      remove: (id) => resumeApi.deleteItem('achievements', id),
    },
  },
  services: {
    label: 'Services',
    noun: 'service',
    plural: 'services',
    fields: [
      { key: 'title', label: 'Title', required: true },
      { key: 'description', label: 'Description', type: 'textarea', required: true },
      { key: 'tags', label: 'Tags (comma separated)', type: 'tags', placeholder: 'React, Node.js' },
      { key: 'icon', label: 'Icon', type: 'select', options: SERVICE_ICONS, half: true },
      { key: 'sort_order', label: 'Sort order', type: 'number', half: true },
      { key: 'is_active', label: 'Shown on the site', type: 'toggle' },
    ],
    defaults: { icon: 'code', is_active: true, tags: [] },
    title: (r) => r.title,
    sub: (r) => [r.icon, asList(r.tags).join(', ')].filter(Boolean).join(' · '),
    hidden: (r) => !r.is_active,
    api: {
      list: () => servicesApi.getAdminAll(),
      create: (d) => servicesApi.create(d),
      update: (id, d) => servicesApi.update(id, d),
      remove: (id) => servicesApi.delete(id),
    },
  },
}

const emptyForm = (tab) => {
  const form = Object.fromEntries(tab.fields.map((f) => [f.key, f.type === 'number' ? 0 : '']))
  return { ...form, ...tab.defaults }
}

/** Only the form's own fields are sent; tags go as an array, numbers as numbers. */
const toPayload = (tab, form) => Object.fromEntries(tab.fields.map((f) => {
  const v = form[f.key]
  if (f.type === 'tags') return [f.key, (Array.isArray(v) ? v : String(v ?? '').split(',')).map((t) => t.trim()).filter(Boolean)]
  if (f.type === 'number') return [f.key, Number(v) || 0]
  if (f.type === 'toggle') return [f.key, !!v]
  return [f.key, v ?? '']
}))

function Field({ field, value, onChange }) {
  const id = `f-${field.key}`
  if (field.type === 'toggle') {
    return (
      <label className="col-span-2 flex items-center gap-2 text-ink-300 text-sm">
        <input type="checkbox" className="accent-brand-500" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
        {field.label}
      </label>
    )
  }
  return (
    <div className={field.half ? '' : 'col-span-2'}>
      <label htmlFor={id} className="label">{field.label}{field.required && ' *'}</label>
      {field.type === 'textarea' ? (
        <textarea id={id} className="input resize-none" rows={4} value={value ?? ''} required={field.required} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} />
      ) : field.type === 'select' ? (
        <select id={id} className="input" value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
          {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input
          id={id}
          className="input"
          type={field.type === 'number' ? 'number' : field.type === 'url' ? 'url' : 'text'}
          min={field.type === 'number' ? 0 : undefined}
          value={field.type === 'tags' && Array.isArray(value) ? value.join(', ') : value ?? ''}
          required={field.required}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  )
}

function ListTab({ tab }) {
  const [rows, setRows] = useState([])
  const [loaded, setLoaded] = useState(false)
  const [editing, setEditing] = useState(null) // null = closed, {} = new, row = edit
  const [form, setForm] = useState({})
  const [saving, setSaving] = useState(false)

  const load = () => tab.api.list().then((r) => setRows(r.data || [])).catch(() => {}).finally(() => setLoaded(true))
  useEffect(() => { load() }, [tab])

  const open = (row) => {
    setEditing(row)
    setForm(row.id ? { ...emptyForm(tab), ...row, ...('tags' in row && { tags: asList(row.tags) }), is_active: row.is_active === undefined ? true : !!row.is_active } : emptyForm(tab))
  }
  const close = () => setEditing(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = toPayload(tab, form)
      if (editing.id) await tab.api.update(editing.id, payload)
      else await tab.api.create(payload)
      toast.success(editing.id ? 'Saved' : 'Added')
      close(); load()
    } catch { /* Global interceptor shows the error */ }
    finally { setSaving(false) }
  }

  const handleDelete = async (row) => {
    if (!confirm(`Delete "${tab.title(row)}"?`)) return
    try { await tab.api.remove(row.id); toast.success('Deleted'); load() }
    catch { /* Global interceptor shows the error */ }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-ink-500 text-sm">{rows.length} {rows.length === 1 ? tab.noun : tab.plural}</p>
        <button onClick={() => open({})} className="btn-primary"><PlusIcon className="w-4 h-4" /> Add {tab.noun}</button>
      </div>

      {loaded && rows.length === 0 && (
        <div className="card p-10 text-center text-ink-500">Nothing here yet. The About page hides this section until you add one.</div>
      )}

      <div className="grid gap-3">
        {rows.map((row) => (
          <div key={row.id} className="card p-4 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-white font-medium">
                {tab.title(row)}
                {tab.hidden?.(row) && <span className="badge-gray text-xs ml-2">hidden</span>}
              </p>
              {tab.sub(row) && <p className="text-ink-500 text-sm mt-0.5">{tab.sub(row)}</p>}
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button onClick={() => open(row)} className="p-2 text-ink-400 hover:text-brand-400" aria-label="Edit"><PencilIcon className="w-4 h-4" /></button>
              <button onClick={() => handleDelete(row)} className="p-2 text-ink-400 hover:text-red-400" aria-label="Delete"><TrashIcon className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto" onClick={(e) => e.target === e.currentTarget && close()}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-lg bg-ink-900 border border-ink-700 rounded-2xl shadow-2xl max-h-[calc(100dvh-2rem)] flex flex-col my-auto">
            <div className="p-5 border-b border-ink-700 flex items-center justify-between">
              <h3 className="text-white font-semibold capitalize">{editing.id ? 'Edit' : 'Add'} {tab.noun}</h3>
              <button onClick={close} className="text-ink-400 hover:text-white text-2xl" aria-label="Close">×</button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 overflow-y-auto flex-1 min-h-0">
              <div className="grid grid-cols-2 gap-4">
                {tab.fields.map((f) => (
                  <Field key={f.key} field={f} value={form[f.key]} onChange={(v) => setForm((s) => ({ ...s, [f.key]: v }))} />
                ))}
              </div>
              <div className="flex gap-3 pt-5">
                <button type="button" onClick={close} className="btn-secondary flex-1 justify-center">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center">{saving ? 'Saving…' : 'Save'}</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  )
}

/** The numbers row on About, stored as JSON in the `stats` setting. */
function StatsTab() {
  const [stats, setStats] = useState([])
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    settingsApi.getAll().then((r) => {
      try { setStats(JSON.parse(r.data?.stats || '[]')) } catch { setStats([]) }
    }).catch(() => {})
  }, [])

  const setAt = (i, k, v) => setStats((s) => s.map((row, idx) => (idx === i ? { ...row, [k]: v } : row)))
  const move = (i, d) => setStats((s) => {
    const j = i + d
    if (j < 0 || j >= s.length) return s
    const next = [...s];
    [next[i], next[j]] = [next[j], next[i]]
    return next
  })

  const save = async () => {
    const clean = stats.map((s) => ({ label: s.label.trim(), value: String(s.value).trim() })).filter((s) => s.label && s.value)
    setSaving(true)
    try {
      await settingsApi.updateAll({ stats: JSON.stringify(clean) })
      setStats(clean)
      toast.success('Stats saved')
    } catch { /* Global interceptor shows the error */ }
    finally { setSaving(false) }
  }

  return (
    <div className="space-y-4">
      <p className="text-ink-500 text-sm">The numbers row on the About page. A value like <span className="font-mono text-ink-300">5+</span> counts up to 5 and keeps the “+”. Empty rows are dropped on save.</p>
      <div className="card p-4 space-y-3">
        {stats.length === 0 && <p className="text-ink-500 text-sm">No stats yet. The About page hides the row until you add one.</p>}
        {stats.map((s, i) => (
          <div key={i} className="flex items-center gap-1 sm:gap-2">
            <input className="input w-16 sm:w-24 px-3" aria-label="Value" placeholder="5+" value={s.value} onChange={(e) => setAt(i, 'value', e.target.value)} />
            <input className="input flex-1 min-w-0 px-3" aria-label="Label" placeholder="Projects Built" value={s.label} onChange={(e) => setAt(i, 'label', e.target.value)} />
            <button onClick={() => move(i, -1)} disabled={i === 0} className="p-1.5 sm:p-2 text-ink-400 hover:text-white disabled:opacity-30" aria-label="Move up"><ArrowUpIcon className="w-4 h-4" /></button>
            <button onClick={() => move(i, 1)} disabled={i === stats.length - 1} className="p-1.5 sm:p-2 text-ink-400 hover:text-white disabled:opacity-30" aria-label="Move down"><ArrowDownIcon className="w-4 h-4" /></button>
            <button onClick={() => setStats((all) => all.filter((_, idx) => idx !== i))} className="p-1.5 sm:p-2 text-ink-400 hover:text-red-400" aria-label="Remove"><TrashIcon className="w-4 h-4" /></button>
          </div>
        ))}
        <button onClick={() => setStats((s) => [...s, { label: '', value: '' }])} className="btn-secondary py-2 px-4 text-sm"><PlusIcon className="w-4 h-4" /> Add stat</button>
      </div>
      <button onClick={save} disabled={saving} className="btn-primary">{saving ? 'Saving…' : 'Save stats'}</button>
    </div>
  )
}

const TAB_KEYS = [...Object.keys(TABS), 'stats']

export default function AdminAbout() {
  const [active, setActive] = useState('education')

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white mb-1">About page</h2>
        <p className="text-ink-500 text-sm">Education, certifications, achievements, services and the stats row shown on About.</p>
      </div>

      <div className="flex gap-1 bg-ink-800/50 p-1 rounded-xl w-fit max-w-full overflow-x-auto">
        {TAB_KEYS.map((k) => (
          <button
            key={k}
            onClick={() => setActive(k)}
            className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${active === k ? 'bg-brand-500 text-ink-950' : 'text-ink-400 hover:text-white'}`}
          >
            {k === 'stats' ? 'Stats' : TABS[k].label}
          </button>
        ))}
      </div>

      {active === 'stats' ? <StatsTab /> : <ListTab key={active} tab={TABS[active]} />}
    </div>
  )
}
