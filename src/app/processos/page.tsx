'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { DashboardIcon, DocumentIcon, UsersIcon, ProcessIcon, AutomationIcon, IntegrationIcon, SettingsIcon, LogoutIcon, SearchIcon, PlusIcon, EyeIcon, WhatsAppIcon, EmailIcon, MondayIcon, SparkleIcon, BuildingIcon } from '@/components/ui/Icons';
import { processes, processStages } from '@/data/mockData';

export default function ProcessosPage() {
  const [filter, setFilter] = useState('todos');

  const filteredProcesses = filter === 'todos' ? processes : processes.filter(p => p.status === filter);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-secondary-200 hidden lg:block z-40">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-primary-500 flex items-center justify-center">
              <SparkleIcon className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-secondary-800">Credit<span className="text-primary">Flow</span></span>
          </Link>
        </div>

        <nav className="px-4 space-y-1">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon, href: '/dashboard' },
            { id: 'processos', label: 'Processos', icon: ProcessIcon, href: '/processos', active: true, badge: 4 },
            { id: 'documentos', label: 'Documentos', icon: DocumentIcon, href: '/documentos' },
            { id: 'clientes', label: 'Clientes', icon: UsersIcon, href: '/clientes' },
            { id: 'automacoes', label: 'Automações', icon: AutomationIcon, href: '/automacoes' },
            { id: 'integracoes', label: 'Integrações', icon: IntegrationIcon, href: '/integracoes' },
            { id: 'configuracoes', label: 'Configurações', icon: SettingsIcon, href: '/configuracoes' },
          ].map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={item.active ? 'sidebar-link-active' : 'sidebar-link'}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
              {item.badge && (
                <span className="ml-auto px-2 py-0.5 rounded-full bg-red-500 text-white text-xs font-medium">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-secondary-200">
          <Link href="/login">
            <Button variant="ghost" fullWidth size="sm">
              <LogoutIcon className="w-4 h-4" />
              Sair
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white border-b border-secondary-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-secondary-800">Processos</h1>
              <p className="text-secondary-500">Gestão de processos de crédito imobiliário</p>
            </div>
            <Button variant="primary">
              <PlusIcon className="w-5 h-5" />
              Novo Processo
            </Button>
          </div>
        </header>

        <div className="p-6">
          {/* Process Stages */}
          <div className="card p-4 mb-6">
            <div className="flex items-center justify-between gap-4 overflow-x-auto">
              {processStages.map((stage, index) => (
                <div key={stage.id} className="flex items-center gap-2 min-w-fit">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                    index === 0 ? 'bg-gradient-to-r from-primary to-primary-500 text-white' :
                    'bg-secondary-100 text-secondary-600'
                  }`}>
                    {stage.id}
                  </div>
                  <div>
                    <p className="text-secondary-800 text-sm font-medium">{stage.name}</p>
                    <p className="text-secondary-500 text-xs hidden sm:block">{stage.description}</p>
                  </div>
                  {index < processStages.length - 1 && (
                    <div className="w-8 h-0.5 bg-secondary-200 mx-2"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Filters */}
          <div className="card p-4 mb-6">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex-1 relative min-w-[250px]">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                <input
                  type="text"
                  placeholder="Buscar por cliente ou número do processo..."
                  className="input-field pl-12"
                />
              </div>
              <div className="flex gap-2">
                {['todos', 'documentacao', 'analise', 'aprovacao', 'contrato', 'finalizado'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      filter === f
                        ? 'bg-gradient-to-r from-primary to-primary-500 text-white'
                        : 'bg-secondary-100 text-secondary-600 hover:bg-secondary-200'
                    }`}
                  >
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Process List */}
          <div className="space-y-4">
            {filteredProcesses.map((process) => (
              <div key={process.id} className="card p-6">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-primary to-primary-500 flex items-center justify-center text-white font-bold text-xl">
                        {process.clientName.charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-secondary-800">{process.clientName}</h3>
                        <p className="text-secondary-500 text-sm">Processo: {process.id}</p>
                      </div>
                      <span className={`badge ${
                        process.status === 'finalizado' ? 'badge-success' :
                        process.status === 'contrato' ? 'badge-info' :
                        process.status === 'aprovacao' ? 'badge-warning' :
                        process.status === 'cancelado' ? 'badge-danger' :
                        'badge-secondary'
                      }`}>
                        {process.status}
                      </span>
                      {process.mondayItemId && (
                        <span className="badge bg-purple-100 text-purple-600">
                          <MondayIcon className="w-3 h-3 mr-1" />
                          Monday
                        </span>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-secondary-500 text-xs mb-1">Valor do Crédito</p>
                        <p className="text-secondary-800 font-semibold">{formatCurrency(process.creditAmount)}</p>
                      </div>
                      <div>
                        <p className="text-secondary-500 text-xs mb-1">Valor do Imóvel</p>
                        <p className="text-secondary-800">{formatCurrency(process.propertyValue)}</p>
                      </div>
                      <div>
                        <p className="text-secondary-500 text-xs mb-1">Banco</p>
                        <p className="text-secondary-800">{process.bank}</p>
                      </div>
                      <div>
                        <p className="text-secondary-500 text-xs mb-1">Atualizado</p>
                        <p className="text-secondary-800">{formatDate(process.updatedAt)}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <BuildingIcon className="w-4 h-4 text-secondary-400" />
                      <p className="text-secondary-600 text-sm">{process.propertyAddress}</p>
                    </div>

                    {/* Progress Bar */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-secondary-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all"
                          style={{ width: `${(process.stage / process.totalStages) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-secondary-500">
                        Etapa {process.stage} de {process.totalStages}
                      </span>
                    </div>

                    {/* Notifications */}
                    {process.notifications.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {process.notifications.map((notif) => (
                          <span key={notif.id} className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs ${
                            notif.type === 'whatsapp' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {notif.type === 'whatsapp' ? <WhatsAppIcon className="w-3 h-3" /> : <EmailIcon className="w-3 h-3" />}
                            {notif.template} - {notif.status}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex lg:flex-col gap-2">
                    <Button variant="outline" size="sm">
                      <EyeIcon className="w-4 h-4" />
                      Detalhes
                    </Button>
                    <Button variant="outline" size="sm">
                      <DocumentIcon className="w-4 h-4" />
                      Documentos
                    </Button>
                    <Button variant="outline" size="sm">
                      <WhatsAppIcon className="w-4 h-4" />
                      Notificar
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
