export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  cpf: string;
  status: 'novo' | 'em_analise' | 'aprovado' | 'reprovado' | 'contrato';
  creditAmount: number;
  propertyValue: number;
  createdAt: string;
  documentsCount: number;
  documentsProcessed: number;
}

export interface Document {
  id: string;
  clientId: string;
  clientName: string;
  type: 'rg_cnh' | 'comprovante_renda' | 'extrato_bancario' | 'ir' | 'documento_imovel';
  fileName: string;
  uploadedAt: string;
  ocrStatus: 'pendente' | 'processando' | 'concluido' | 'erro';
  extractedData?: Record<string, string>;
  confidence?: number;
}

export interface CreditProcess {
  id: string;
  clientId: string;
  clientName: string;
  status: 'documentacao' | 'analise' | 'aprovacao' | 'contrato' | 'finalizado' | 'cancelado';
  stage: number;
  totalStages: number;
  creditAmount: number;
  propertyValue: number;
  propertyAddress: string;
  bank: string;
  createdAt: string;
  updatedAt: string;
  mondayItemId?: string;
  notifications: ProcessNotification[];
}

export interface ProcessNotification {
  id: string;
  type: 'whatsapp' | 'email';
  template: string;
  status: 'enviado' | 'entregue' | 'lido' | 'erro';
  sentAt: string;
}

export interface Automation {
  id: string;
  name: string;
  trigger: string;
  action: string;
  status: 'ativo' | 'inativo';
  executions: number;
  lastExecution?: string;
  channel: 'whatsapp' | 'email' | 'monday';
}

export interface DashboardStats {
  totalProcesses: number;
  processesInProgress: number;
  documentsProcessed: number;
  automationsExecuted: number;
  conversionRate: number;
  avgProcessingTime: string;
}

export interface Activity {
  id: string;
  type: 'document' | 'process' | 'automation' | 'notification';
  description: string;
  timestamp: string;
  icon: string;
}

export const clients: Client[] = [
  {
    id: 'CLI001',
    name: 'Maria Santos Silva',
    email: 'maria.santos@email.com',
    phone: '(11) 98765-4321',
    cpf: '123.456.789-00',
    status: 'em_analise',
    creditAmount: 450000,
    propertyValue: 580000,
    createdAt: '2026-03-10',
    documentsCount: 5,
    documentsProcessed: 3,
  },
  {
    id: 'CLI002',
    name: 'João Pedro Oliveira',
    email: 'joao.oliveira@email.com',
    phone: '(11) 99876-5432',
    cpf: '987.654.321-00',
    status: 'aprovado',
    creditAmount: 320000,
    propertyValue: 420000,
    createdAt: '2026-03-08',
    documentsCount: 5,
    documentsProcessed: 5,
  },
  {
    id: 'CLI003',
    name: 'Ana Carolina Ferreira',
    email: 'ana.ferreira@email.com',
    phone: '(21) 98765-1234',
    cpf: '456.789.123-00',
    status: 'novo',
    creditAmount: 280000,
    propertyValue: 350000,
    createdAt: '2026-03-12',
    documentsCount: 5,
    documentsProcessed: 0,
  },
  {
    id: 'CLI004',
    name: 'Carlos Eduardo Lima',
    email: 'carlos.lima@email.com',
    phone: '(11) 97654-3210',
    cpf: '789.123.456-00',
    status: 'contrato',
    creditAmount: 520000,
    propertyValue: 680000,
    createdAt: '2026-03-01',
    documentsCount: 5,
    documentsProcessed: 5,
  },
  {
    id: 'CLI005',
    name: 'Fernanda Costa Rodrigues',
    email: 'fernanda.costa@email.com',
    phone: '(31) 98765-9876',
    cpf: '321.654.987-00',
    status: 'reprovado',
    creditAmount: 180000,
    propertyValue: 230000,
    createdAt: '2026-03-05',
    documentsCount: 5,
    documentsProcessed: 5,
  },
];

export const documents: Document[] = [
  {
    id: 'DOC001',
    clientId: 'CLI001',
    clientName: 'Maria Santos Silva',
    type: 'rg_cnh',
    fileName: 'cnh_maria_santos.pdf',
    uploadedAt: '2026-03-10T10:30:00',
    ocrStatus: 'concluido',
    extractedData: {
      nome: 'Maria Santos Silva',
      cpf: '123.456.789-00',
      rg: '12.345.678-9',
      dataNascimento: '15/05/1985',
      validade: '10/05/2030',
    },
    confidence: 98.5,
  },
  {
    id: 'DOC002',
    clientId: 'CLI001',
    clientName: 'Maria Santos Silva',
    type: 'comprovante_renda',
    fileName: 'holerite_marco_2026.pdf',
    uploadedAt: '2026-03-10T10:35:00',
    ocrStatus: 'concluido',
    extractedData: {
      empresa: 'Tech Solutions Ltda',
      salarioBruto: 'R$ 12.500,00',
      salarioLiquido: 'R$ 9.850,00',
      competencia: 'Março/2026',
    },
    confidence: 95.2,
  },
  {
    id: 'DOC003',
    clientId: 'CLI001',
    clientName: 'Maria Santos Silva',
    type: 'extrato_bancario',
    fileName: 'extrato_itau_fev2026.pdf',
    uploadedAt: '2026-03-10T10:40:00',
    ocrStatus: 'processando',
  },
  {
    id: 'DOC004',
    clientId: 'CLI002',
    clientName: 'João Pedro Oliveira',
    type: 'ir',
    fileName: 'irpf_2025_joao.pdf',
    uploadedAt: '2026-03-08T14:20:00',
    ocrStatus: 'concluido',
    extractedData: {
      anoCalendario: '2025',
      rendaTributavel: 'R$ 156.000,00',
      impostoDevido: 'R$ 18.720,00',
      restituicao: 'R$ 2.340,00',
    },
    confidence: 97.8,
  },
  {
    id: 'DOC005',
    clientId: 'CLI003',
    clientName: 'Ana Carolina Ferreira',
    type: 'documento_imovel',
    fileName: 'matricula_imovel.pdf',
    uploadedAt: '2026-03-12T09:15:00',
    ocrStatus: 'pendente',
  },
  {
    id: 'DOC006',
    clientId: 'CLI002',
    clientName: 'João Pedro Oliveira',
    type: 'documento_imovel',
    fileName: 'escritura_imovel.pdf',
    uploadedAt: '2026-03-08T14:45:00',
    ocrStatus: 'concluido',
    extractedData: {
      endereco: 'Rua das Flores, 123 - Jardim Primavera',
      cidade: 'São Paulo - SP',
      areaTotal: '120m²',
      matricula: '123.456',
    },
    confidence: 94.1,
  },
];

export const processes: CreditProcess[] = [
  {
    id: 'PROC001',
    clientId: 'CLI001',
    clientName: 'Maria Santos Silva',
    status: 'analise',
    stage: 2,
    totalStages: 5,
    creditAmount: 450000,
    propertyValue: 580000,
    propertyAddress: 'Av. Paulista, 1000 - Bela Vista, São Paulo',
    bank: 'Caixa Econômica Federal',
    createdAt: '2026-03-10',
    updatedAt: '2026-03-13',
    mondayItemId: '1234567890',
    notifications: [
      { id: 'N001', type: 'whatsapp', template: 'Documentos recebidos', status: 'lido', sentAt: '2026-03-10T11:00:00' },
      { id: 'N002', type: 'email', template: 'Análise iniciada', status: 'entregue', sentAt: '2026-03-12T09:00:00' },
    ],
  },
  {
    id: 'PROC002',
    clientId: 'CLI002',
    clientName: 'João Pedro Oliveira',
    status: 'aprovacao',
    stage: 3,
    totalStages: 5,
    creditAmount: 320000,
    propertyValue: 420000,
    propertyAddress: 'Rua das Flores, 123 - Jardim Primavera, São Paulo',
    bank: 'Bradesco',
    createdAt: '2026-03-08',
    updatedAt: '2026-03-14',
    mondayItemId: '0987654321',
    notifications: [
      { id: 'N003', type: 'whatsapp', template: 'Crédito pré-aprovado', status: 'lido', sentAt: '2026-03-13T15:30:00' },
    ],
  },
  {
    id: 'PROC003',
    clientId: 'CLI004',
    clientName: 'Carlos Eduardo Lima',
    status: 'contrato',
    stage: 4,
    totalStages: 5,
    creditAmount: 520000,
    propertyValue: 680000,
    propertyAddress: 'Rua Augusta, 500 - Consolação, São Paulo',
    bank: 'Itaú',
    createdAt: '2026-03-01',
    updatedAt: '2026-03-14',
    mondayItemId: '1122334455',
    notifications: [
      { id: 'N004', type: 'email', template: 'Contrato disponível', status: 'entregue', sentAt: '2026-03-14T10:00:00' },
    ],
  },
  {
    id: 'PROC004',
    clientId: 'CLI003',
    clientName: 'Ana Carolina Ferreira',
    status: 'documentacao',
    stage: 1,
    totalStages: 5,
    creditAmount: 280000,
    propertyValue: 350000,
    propertyAddress: 'Rua Oscar Freire, 200 - Pinheiros, São Paulo',
    bank: 'Santander',
    createdAt: '2026-03-12',
    updatedAt: '2026-03-12',
    notifications: [],
  },
];

export const automations: Automation[] = [
  {
    id: 'AUTO001',
    name: 'Notificar recebimento de documentos',
    trigger: 'Documento enviado pelo cliente',
    action: 'Enviar WhatsApp de confirmação',
    status: 'ativo',
    channel: 'whatsapp',
    executions: 156,
    lastExecution: '2026-03-14T10:30:00',
  },
  {
    id: 'AUTO002',
    name: 'Atualizar Monday.com - Análise',
    trigger: 'Todos documentos processados por OCR',
    action: 'Mover item para coluna "Em Análise"',
    status: 'ativo',
    channel: 'monday',
    executions: 89,
    lastExecution: '2026-03-14T09:15:00',
  },
  {
    id: 'AUTO003',
    name: 'Email de aprovação de crédito',
    trigger: 'Crédito aprovado pelo banco',
    action: 'Enviar email com detalhes da aprovação',
    status: 'ativo',
    channel: 'email',
    executions: 45,
    lastExecution: '2026-03-13T16:45:00',
  },
  {
    id: 'AUTO004',
    name: 'Solicitar documentos pendentes',
    trigger: 'Documentação incompleta após 48h',
    action: 'Enviar WhatsApp solicitando documentos',
    status: 'ativo',
    channel: 'whatsapp',
    executions: 32,
    lastExecution: '2026-03-14T08:00:00',
  },
  {
    id: 'AUTO005',
    name: 'Notificar emissão de contrato',
    trigger: 'Contrato gerado no sistema',
    action: 'Enviar email e WhatsApp com contrato',
    status: 'ativo',
    channel: 'email',
    executions: 28,
    lastExecution: '2026-03-14T11:20:00',
  },
  {
    id: 'AUTO006',
    name: 'Atualizar Monday - Reprovação',
    trigger: 'Crédito reprovado',
    action: 'Mover item para "Reprovados" e notificar',
    status: 'inativo',
    channel: 'monday',
    executions: 12,
    lastExecution: '2026-03-10T14:30:00',
  },
];

export const dashboardStats: DashboardStats = {
  totalProcesses: 127,
  processesInProgress: 34,
  documentsProcessed: 423,
  automationsExecuted: 1256,
  conversionRate: 78.5,
  avgProcessingTime: '4.2 dias',
};

export const recentActivities: Activity[] = [
  {
    id: 'ACT001',
    type: 'document',
    description: 'OCR concluído - CNH de Maria Santos',
    timestamp: '2026-03-14T10:45:00',
    icon: 'scan',
  },
  {
    id: 'ACT002',
    type: 'notification',
    description: 'WhatsApp enviado para João Oliveira',
    timestamp: '2026-03-14T10:30:00',
    icon: 'whatsapp',
  },
  {
    id: 'ACT003',
    type: 'process',
    description: 'Processo PROC002 atualizado no Monday',
    timestamp: '2026-03-14T09:15:00',
    icon: 'monday',
  },
  {
    id: 'ACT004',
    type: 'automation',
    description: 'Automação "Email aprovação" executada',
    timestamp: '2026-03-14T08:00:00',
    icon: 'automation',
  },
  {
    id: 'ACT005',
    type: 'document',
    description: 'Novo documento recebido - Ana Ferreira',
    timestamp: '2026-03-14T07:30:00',
    icon: 'upload',
  },
];

export const documentTypes = {
  rg_cnh: 'RG/CNH',
  comprovante_renda: 'Comprovante de Renda',
  extrato_bancario: 'Extrato Bancário',
  ir: 'Declaração de IR',
  documento_imovel: 'Documento do Imóvel',
};

export const processStages = [
  { id: 1, name: 'Documentação', description: 'Coleta e processamento de documentos' },
  { id: 2, name: 'Análise', description: 'Análise de crédito pelo banco' },
  { id: 3, name: 'Aprovação', description: 'Aprovação e condições do financiamento' },
  { id: 4, name: 'Contrato', description: 'Geração e assinatura do contrato' },
  { id: 5, name: 'Finalizado', description: 'Processo concluído com sucesso' },
];
