'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  Bike, Users, MessageSquare, CheckCircle, LogOut, Menu, X,
  TrendingUp, Phone, MapPin, Calendar, Filter, Search,
  Download, Eye, Edit, ChevronDown,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Stats {
  totalLeads: number
  newLeads: number
  contactedLeads: number
  convertedLeads: number
  totalMessages: number
}

interface Lead {
  id: string
  name: string
  phone: string
  email?: string
  vehicleType: string
  brand: string
  model: string
  condition: string
  city: string
  estimatedValueMin?: number
  estimatedValueMax?: number
  status: string
  createdAt: string
}

const STATUS_COLORS: Record<string, string> = {
  NEW: 'badge-green',
  CONTACTED: 'badge-blue',
  PICKUP_SCHEDULED: 'badge-purple',
  INSPECTION_DONE: 'badge-yellow',
  CONVERTED: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  REJECTED: 'badge-red',
  LOST: 'badge-gray',
}

const STATUS_LABELS: Record<string, string> = {
  NEW: 'New',
  CONTACTED: 'Contacted',
  PICKUP_SCHEDULED: 'Pickup Scheduled',
  INSPECTION_DONE: 'Inspected',
  CONVERTED: 'Converted',
  REJECTED: 'Rejected',
  LOST: 'Lost',
}

export default function AdminDashboard() {
  const router = useRouter()
  const [stats, setStats] = useState<Stats | null>(null)
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'leads' | 'messages'>('overview')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const loadStats = async () => {
    try {
      const res = await fetch('/api/admin/stats')
      if (res.status === 401) { router.push('/admin/login'); return }
      const data = await res.json()
      setStats(data.stats)
      setLeads(data.recentLeads || [])
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const loadLeads = async () => {
    try {
      const params = new URLSearchParams({
        status: statusFilter,
        page: String(page),
        search: searchQuery,
      })
      const res = await fetch(`/api/admin/leads?${params}`)
      if (res.status === 401) { router.push('/admin/login'); return }
      const data = await res.json()
      setLeads(data.leads || [])
      setTotalPages(data.pagination?.pages || 1)
    } catch (e) {
      console.error(e)
    }
  }

  useEffect(() => { loadStats() }, [])

  useEffect(() => {
    if (activeTab === 'leads') { loadLeads() }
  }, [activeTab, statusFilter, searchQuery, page])

  const handleLogout = async () => {
    await fetch('/api/admin/auth/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  const handleStatusUpdate = async (leadId: string, newStatus: string) => {
    await fetch('/api/admin/leads', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: leadId, status: newStatus }),
    })
    loadLeads()
  }

  const formatCurrency = (n?: number) => n ? `₹${n.toLocaleString('en-IN')}` : '—'
  const formatDate = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit', hour: '2-digit', minute: '2-digit' })

  return (
    <div className="min-h-screen bg-white flex">
      {/* Sidebar */}
      <aside className={cn(
        'fixed lg:static inset-y-0 left-0 z-50 w-56 bg-gray-50 border-r border-gray-200 flex flex-col transition-transform duration-300',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}>
        {/* Logo */}
        <div className="px-5 py-4 border-b border-gray-200">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#0b1c2c] flex items-center justify-center">
              <Bike className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-700 text-sm text-[#0b1c2c]">
              Bike<span className="text-[#c62828]">Scrap</span>
            </span>
          </Link>
          <p className="text-xs text-gray-500 mt-1">Admin Panel</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {[
            { id: 'overview', label: 'Overview', icon: TrendingUp },
            { id: 'leads', label: 'Leads', icon: Users },
            { id: 'messages', label: 'Messages', icon: MessageSquare },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id as typeof activeTab); setSidebarOpen(false) }}
              className={cn(
                'w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors',
                activeTab === item.id
                  ? 'bg-red-50 text-[#c62828] font-medium'
                  : 'text-gray-600 hover:bg-black/[0.04] hover:text-gray-900'
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
              {item.id === 'leads' && stats && (
                <span className="ml-auto text-xs bg-[#c62828] text-white rounded-full w-5 h-5 flex items-center justify-center">
                  {stats.newLeads}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-3 pb-4 border-t border-gray-200 pt-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-red-950/20 hover:text-red-400 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Sidebar backdrop */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-gray-50/95 backdrop-blur border-b border-gray-200 px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg bg-black/5 text-gray-600"
          >
            <Menu className="w-4 h-4" />
          </button>
          <h1 className="font-display font-700 text-base text-gray-900">
            {activeTab === 'overview' ? 'Dashboard Overview' : activeTab === 'leads' ? 'Leads' : 'Messages'}
          </h1>
          <div className="ml-auto flex items-center gap-2">
            <Link href="/" target="_blank" className="text-xs text-gray-600 hover:text-gray-800 transition-colors flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              View Site
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-6">
          {loading && (
            <div className="flex items-center justify-center h-64">
              <div className="text-gray-500 text-sm">Loading...</div>
            </div>
          )}

          {/* OVERVIEW */}
          {!loading && activeTab === 'overview' && stats && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Leads', value: stats.totalLeads, icon: Users, color: 'text-[#0b1c2c]' },
                  { label: 'New Leads', value: stats.newLeads, icon: TrendingUp, color: 'text-[#c62828]' },
                  { label: 'Converted', value: stats.convertedLeads, icon: CheckCircle, color: 'text-emerald-600' },
                  { label: 'Messages', value: stats.totalMessages, icon: MessageSquare, color: 'text-purple-400' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white border border-gray-200 rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-gray-500">{stat.label}</span>
                      <stat.icon className={`w-4 h-4 ${stat.color}`} />
                    </div>
                    <div className="font-display font-800 text-2xl text-gray-900">{stat.value}</div>
                  </div>
                ))}
              </div>

              {/* Recent Leads */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-display font-600 text-sm text-gray-600">Recent Leads</h2>
                  <button
                    onClick={() => setActiveTab('leads')}
                    className="text-xs text-[#c62828] hover:text-[#a31b1b] font-medium"
                  >
                    View all →
                  </button>
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200">
                          {['Name', 'Phone', 'Bike', 'City', 'Est. Value', 'Status', 'Date'].map((h) => (
                            <th key={h} className="text-left px-4 py-3 text-xs text-gray-500 font-medium">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {leads.slice(0, 8).map((lead) => (
                          <tr key={lead.id} className="border-b border-gray-200 hover:bg-white/[0.02]">
                            <td className="px-4 py-3 text-gray-800 font-medium">{lead.name}</td>
                            <td className="px-4 py-3">
                              <a href={`tel:${lead.phone}`} className="text-[#c62828] hover:text-[#a31b1b]">{lead.phone}</a>
                            </td>
                            <td className="px-4 py-3 text-gray-600">{lead.brand} {lead.model}</td>
                            <td className="px-4 py-3 text-gray-600">{lead.city}</td>
                            <td className="px-4 py-3 text-gray-600 text-xs">
                              {lead.estimatedValueMin ? `${formatCurrency(lead.estimatedValueMin)}–${formatCurrency(lead.estimatedValueMax)}` : '—'}
                            </td>
                            <td className="px-4 py-3">
                              <span className={`badge ${STATUS_COLORS[lead.status] || 'badge-gray'} text-xs`}>
                                {STATUS_LABELS[lead.status] || lead.status}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-gray-500 text-xs">{formatDate(lead.createdAt)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* LEADS */}
          {!loading && activeTab === 'leads' && (
            <div className="space-y-4">
              {/* Filters */}
              <div className="flex flex-wrap gap-3">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search name, phone, city..."
                    className="form-input pl-9 py-2 text-sm w-full"
                    value={searchQuery}
                    onChange={(e) => { setSearchQuery(e.target.value); setPage(1) }}
                  />
                </div>
                <select
                  className="form-select py-2 text-sm"
                  value={statusFilter}
                  onChange={(e) => { setStatusFilter(e.target.value); setPage(1) }}
                >
                  <option value="ALL">All Status</option>
                  {Object.entries(STATUS_LABELS).map(([v, l]) => (
                    <option key={v} value={v}>{l}</option>
                  ))}
                </select>
              </div>

              {/* Leads Table */}
              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        {['Name & Contact', 'Bike Details', 'Condition', 'City', 'Value Est.', 'Status', 'Date'].map((h) => (
                          <th key={h} className="text-left px-4 py-3 text-xs text-gray-500 font-medium">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {leads.map((lead) => (
                        <tr key={lead.id} className="border-b border-gray-200 hover:bg-white/[0.02]">
                          <td className="px-4 py-3">
                            <div className="font-medium text-gray-800">{lead.name}</div>
                            <a href={`tel:${lead.phone}`} className="text-xs text-[#c62828]">{lead.phone}</a>
                            {lead.email && <div className="text-xs text-gray-500">{lead.email}</div>}
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-xs badge badge-gray capitalize">{lead.vehicleType}</span>
                            <div className="text-gray-800 text-xs mt-1">{lead.brand} {lead.model}</div>
                          </td>
                          <td className="px-4 py-3 text-xs text-gray-600 capitalize">{lead.condition.replace(/-/g, ' ')}</td>
                          <td className="px-4 py-3 text-xs text-gray-600">{lead.city}</td>
                          <td className="px-4 py-3 text-xs text-gray-600">
                            {lead.estimatedValueMin
                              ? `${formatCurrency(lead.estimatedValueMin)}–${formatCurrency(lead.estimatedValueMax)}`
                              : '—'}
                          </td>
                          <td className="px-4 py-3">
                            <select
                              className="bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-900 px-2 py-1.5 cursor-pointer"
                              value={lead.status}
                              onChange={(e) => handleStatusUpdate(lead.id, e.target.value)}
                            >
                              {Object.entries(STATUS_LABELS).map(([v, l]) => (
                                <option key={v} value={v}>{l}</option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-3 text-xs text-gray-500">{formatDate(lead.createdAt)}</td>
                        </tr>
                      ))}
                      {leads.length === 0 && (
                        <tr>
                          <td colSpan={7} className="px-4 py-8 text-center text-gray-500 text-sm">
                            No leads found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
                    <span className="text-xs text-gray-500">Page {page} of {totalPages}</span>
                    <div className="flex gap-2">
                      <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
                        className="btn btn-secondary btn-sm text-xs disabled:opacity-40">Prev</button>
                      <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}
                        className="btn btn-secondary btn-sm text-xs disabled:opacity-40">Next</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* MESSAGES */}
          {!loading && activeTab === 'messages' && (
            <div className="text-center py-16 text-gray-500">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>Contact messages view coming soon.</p>
              <p className="text-sm mt-1">Messages are stored in the database and accessible via API.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
