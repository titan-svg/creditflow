'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import { DashboardIcon, DocumentIcon, UsersIcon, ProcessIcon, AutomationIcon, IntegrationIcon, SettingsIcon, LogoutIcon, ChartIcon, ScanIcon, CheckIcon, ClockIcon, BellIcon, SparkleIcon, WhatsAppIcon, MondayIcon, ArrowRightIcon } from '@/components/ui/Icons';
import { dashboardStats, recentActivities, processes, documents } from '@/data/mockData';

export default function DashboardPage() {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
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
            { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon, href: '/dashboard', active: true },
            { id: 'processos', label: 'Processos', icon: ProcessIcon, href: '/processos', badge: 4 },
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
              <h1 className="text-2xl font-bold text-secondary-800">Dashboard</h1>
              <p className="text-secondary-500">Visão geral do sistema de automação</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 rounded-lg hover:bg-secondary-100 transition-colors">
                <BellIcon className="w-6 h-6 text-secondary-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-primary-500 flex items-center justify-center text-white font-medium">
                A
              </div>
            </div>
          </div>
        </header>

        <div className="p-6">
          {/* Stats Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="stat-card">
              <div className="stat-icon bg-primary/10">
                <ProcessIcon className="w-7 h-7 text-primary" />
              </div>
              <div>
                <p className="text-secondary-500 text-sm">Processos Ativos</p>
                <p className="text-2xl font-bold text-secondary-800">{dashboardStats.processesInProgress}</p>
                <p className="text-xs text-accent">+12% este mês</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon bg-accent/10">
                <ScanIcon className="w-7 h-7 text-accent" />
              </div>
              <div>
                <p className="text-secondary-500 text-sm">Docs Processados</p>
                <p className="text-2xl font-bold text-secondary-800">{dashboardStats.documentsProcessed}</p>
                <p className="text-xs text-accent">98% precisão OCR</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon bg-purple-100">
                <AutomationIcon className="w-7 h-7 text-purple-600" />
              </div>
              <div>
                <p className="text-secondary-500 text-sm">Automações</p>
                <p className="text-2xl font-bold text-secondary-800">{dashboardStats.automationsExecuted}</p>
                <p className="text-xs text-secondary-500">Este mês</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon bg-yellow-100">
                <ChartIcon className="w-7 h-7 text-yellow-600" />
              </div>
              <div>
                <p className="text-secondary-500 text-sm">Taxa Conversão</p>
                <p className="text-2xl font-bold text-secondary-800">{dashboardStats.conversionRate}%</p>
                <p className="text-xs text-accent">+5% vs anterior</p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Processes */}
            <div className="lg:col-span-2 card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-secondary-800">Processos Recentes</h2>
                <Link href="/processos" className="text-primary text-sm hover:underline flex items-center gap-1">
                  Ver todos <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-4">
                {processes.slice(0, 4).map((process) => (
                  <div key={process.id} className="flex items-center justify-between p-4 bg-secondary-50 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary to-primary-500 flex items-center justify-center text-white font-semibold">
                        {process.clientName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-secondary-800">{process.clientName}</p>
                        <p className="text-secondary-500 text-sm">{formatCurrency(process.creditAmount)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`badge ${
                        process.status === 'finalizado' ? 'badge-success' :
                        process.status === 'contrato' ? 'badge-info' :
                        process.status === 'aprovacao' ? 'badge-warning' :
                        'badge-secondary'
                      }`}>
                        {process.status}
                      </span>
                      <div className="flex items-center gap-1 mt-2">
                        <div className="flex-1 h-1.5 bg-secondary-200 rounded-full overflow-hidden w-20">
                          <div
                            className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                            style={{ width: `${(process.stage / process.totalStages) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-secondary-500">{process.stage}/{process.totalStages}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-secondary-800 mb-6">Atividade Recente</h2>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      activity.type === 'document' ? 'bg-accent/10' :
                      activity.type === 'notification' ? 'bg-green-100' :
                      activity.type === 'process' ? 'bg-purple-100' :
                      'bg-primary/10'
                    }`}>
                      {activity.type === 'document' && <ScanIcon className="w-4 h-4 text-accent" />}
                      {activity.type === 'notification' && <WhatsAppIcon className="w-4 h-4 text-green-600" />}
                      {activity.type === 'process' && <MondayIcon className="w-4 h-4 text-purple-600" />}
                      {activity.type === 'automation' && <AutomationIcon className="w-4 h-4 text-primary" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-secondary-700 text-sm">{activity.description}</p>
                      <p className="text-secondary-400 text-xs">{formatTime(activity.timestamp)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Documents */}
          <div className="mt-6 card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-secondary-800">Documentos em Processamento</h2>
              <Link href="/documentos" className="text-primary text-sm hover:underline flex items-center gap-1">
                Ver todos <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {documents.slice(0, 6).map((doc) => (
                <div key={doc.id} className="p-4 bg-secondary-50 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <DocumentIcon className="w-5 h-5 text-secondary-500" />
                      <span className="text-sm font-medium text-secondary-700">{doc.fileName}</span>
                    </div>
                    <span className={`badge ${
                      doc.ocrStatus === 'concluido' ? 'badge-success' :
                      doc.ocrStatus === 'processando' ? 'badge-warning' :
                      doc.ocrStatus === 'erro' ? 'badge-danger' :
                      'badge-secondary'
                    }`}>
                      {doc.ocrStatus === 'concluido' ? 'OCR OK' :
                       doc.ocrStatus === 'processando' ? 'Processando' :
                       doc.ocrStatus === 'erro' ? 'Erro' : 'Pendente'}
                    </span>
                  </div>
                  <p className="text-secondary-500 text-sm">{doc.clientName}</p>
                  {doc.confidence && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-secondary-200 rounded-full">
                        <div
                          className="h-full bg-accent rounded-full"
                          style={{ width: `${doc.confidence}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-secondary-500">{doc.confidence}%</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
