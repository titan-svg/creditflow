'use client';

import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { ScanIcon, MondayIcon, WhatsAppIcon, EmailIcon, ChartIcon, ShieldIcon, ArrowRightIcon, CheckIcon, SparkleIcon, AutomationIcon } from '@/components/ui/Icons';

export default function Home() {
  const features = [
    {
      icon: ScanIcon,
      title: 'Leitura OCR Inteligente',
      description: 'Extraia dados automaticamente de RG, CNH, comprovantes de renda, extratos bancários e documentos do imóvel com IA avançada.',
      color: 'bg-primary/10 text-primary',
    },
    {
      icon: MondayIcon,
      title: 'Integração Monday.com',
      description: 'Sincronize automaticamente com seu fluxo no Monday, atualizando status e informações em tempo real.',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: WhatsAppIcon,
      title: 'WhatsApp Automático',
      description: 'Notifique clientes via WhatsApp em cada etapa: recebimento, análise, aprovação e emissão de contrato.',
      color: 'bg-accent/10 text-accent',
    },
    {
      icon: EmailIcon,
      title: 'Email Automatizado',
      description: 'Envie comunicações profissionais por email com templates personalizados para cada situação.',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: AutomationIcon,
      title: 'Fluxo Automatizado',
      description: 'Conecte todas as etapas: documento → OCR → status → comunicação, sem intervenção manual.',
      color: 'bg-orange-100 text-orange-600',
    },
    {
      icon: ChartIcon,
      title: 'Dashboard Completo',
      description: 'Acompanhe métricas, processos em andamento, taxa de conversão e performance em tempo real.',
      color: 'bg-secondary-100 text-secondary-600',
    },
  ];

  const steps = [
    { number: '01', title: 'Cliente envia documentos', description: 'Via portal, email ou WhatsApp' },
    { number: '02', title: 'OCR processa automaticamente', description: 'Extração de dados com IA' },
    { number: '03', title: 'Monday.com atualizado', description: 'Status sincronizado em tempo real' },
    { number: '04', title: 'Cliente notificado', description: 'WhatsApp/Email automático' },
  ];

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Header */}
      <header className="bg-white border-b border-secondary-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-primary-500 flex items-center justify-center">
                <SparkleIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-secondary-800">Credit<span className="text-primary">Flow</span></span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-secondary-600 hover:text-primary transition-colors">Funcionalidades</a>
              <a href="#how-it-works" className="text-secondary-600 hover:text-primary transition-colors">Como Funciona</a>
              <a href="#integrations" className="text-secondary-600 hover:text-primary transition-colors">Integrações</a>
            </nav>
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" size="sm">Entrar</Button>
              </Link>
              <Link href="/login">
                <Button variant="primary" size="sm">Começar Agora</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <SparkleIcon className="w-4 h-4" />
                Automação Inteligente para Crédito Imobiliário
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-secondary-900 mb-6">
                Automatize seu fluxo de{' '}
                <span className="bg-gradient-to-r from-primary to-primary-500 bg-clip-text text-transparent">
                  crédito imobiliário
                </span>
              </h1>
              <p className="text-xl text-secondary-600 mb-8">
                Leitura OCR de documentos, integração com Monday.com e comunicação automatizada via WhatsApp e email.
                Reduza tarefas manuais e acelere a análise de crédito.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/login">
                  <Button variant="primary" size="lg">
                    Acessar Plataforma
                    <ArrowRightIcon className="w-5 h-5" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg">
                  Ver Demonstração
                </Button>
              </div>
              <div className="flex items-center gap-6 mt-8 pt-8 border-t border-secondary-200">
                <div>
                  <p className="text-3xl font-bold text-secondary-800">98%</p>
                  <p className="text-secondary-500 text-sm">Precisão OCR</p>
                </div>
                <div className="w-px h-12 bg-secondary-200"></div>
                <div>
                  <p className="text-3xl font-bold text-secondary-800">-70%</p>
                  <p className="text-secondary-500 text-sm">Tempo Manual</p>
                </div>
                <div className="w-px h-12 bg-secondary-200"></div>
                <div>
                  <p className="text-3xl font-bold text-secondary-800">24/7</p>
                  <p className="text-secondary-500 text-sm">Automação Ativa</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
                  alt="Real Estate Credit"
                  width={600}
                  height={450}
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/95 backdrop-blur rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                        <CheckIcon className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="font-semibold text-secondary-800">Crédito Aprovado</p>
                        <p className="text-secondary-500 text-sm">Cliente notificado automaticamente</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className="badge badge-success">OCR Concluído</span>
                      <span className="badge badge-info">Monday Atualizado</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary-900 mb-4">
              Tudo que você precisa para{' '}
              <span className="bg-gradient-to-r from-primary to-primary-500 bg-clip-text text-transparent">
                automatizar
              </span>
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Reduza tarefas manuais, acelere a análise de crédito e melhore a comunicação com seus clientes.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-6 hover:shadow-lg transition-shadow">
                <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-800 mb-2">{feature.title}</h3>
                <p className="text-secondary-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary-900 mb-4">
              Como{' '}
              <span className="bg-gradient-to-r from-primary to-primary-500 bg-clip-text text-transparent">
                funciona
              </span>
            </h2>
            <p className="text-xl text-secondary-600">
              Fluxo automatizado do início ao fim
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="card p-6 text-center">
                  <div className="text-5xl font-bold bg-gradient-to-r from-primary to-primary-500 bg-clip-text text-transparent mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-secondary-800 mb-2">{step.title}</h3>
                  <p className="text-secondary-500 text-sm">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRightIcon className="w-8 h-8 text-primary/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section id="integrations" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-secondary-900 mb-6">
                Integração completa com suas{' '}
                <span className="bg-gradient-to-r from-primary to-primary-500 bg-clip-text text-transparent">
                  ferramentas
                </span>
              </h2>
              <p className="text-xl text-secondary-600 mb-8">
                Conectamos seu fluxo de crédito imobiliário com as ferramentas que você já usa.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-secondary-50 rounded-xl">
                  <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                    <MondayIcon className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-800">Monday.com</h4>
                    <p className="text-secondary-500 text-sm">Atualização automática de status e informações</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-secondary-50 rounded-xl">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <WhatsAppIcon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-800">WhatsApp Business</h4>
                    <p className="text-secondary-500 text-sm">Notificações automáticas para clientes</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-secondary-50 rounded-xl">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                    <EmailIcon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-800">Email SMTP</h4>
                    <p className="text-secondary-500 text-sm">Comunicação profissional automatizada</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
                alt="Dashboard Analytics"
                width={600}
                height={450}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Pronto para automatizar seu fluxo de crédito?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Comece agora e reduza em até 70% o tempo gasto em tarefas manuais.
          </p>
          <Link href="/login">
            <Button variant="accent" size="lg">
              Acessar Plataforma
              <ArrowRightIcon className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-primary-500 flex items-center justify-center">
                <SparkleIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Credit<span className="text-primary">Flow</span></span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="text-secondary-400 hover:text-white transition-colors">Termos de Uso</a>
              <a href="#" className="text-secondary-400 hover:text-white transition-colors">Privacidade</a>
              <a href="#" className="text-secondary-400 hover:text-white transition-colors">Suporte</a>
            </div>
            <p className="text-secondary-400">
              © 2026 CreditFlow. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
