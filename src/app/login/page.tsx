'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import { SparkleIcon } from '@/components/ui/Icons';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary-50 to-accent/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary to-primary-500 flex items-center justify-center">
              <SparkleIcon className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold text-secondary-800">Credit<span className="text-primary">Flow</span></span>
          </Link>
          <h1 className="text-2xl font-bold text-secondary-800 mb-2">Bem-vindo de volta</h1>
          <p className="text-secondary-500">Acesse sua conta para continuar</p>
        </div>

        <div className="card p-8">
          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">Email</label>
              <input type="email" placeholder="seu@email.com" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">Senha</label>
              <input type="password" placeholder="********" className="input-field" />
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-secondary-300 text-primary focus:ring-primary" />
                <span className="text-sm text-secondary-600">Lembrar-me</span>
              </label>
              <a href="#" className="text-sm text-primary hover:underline">Esqueci a senha</a>
            </div>
            <Link href="/dashboard">
              <Button variant="primary" fullWidth>Entrar</Button>
            </Link>
          </form>
          <div className="mt-6 pt-6 border-t border-secondary-200 text-center">
            <p className="text-secondary-500 text-sm">Nao tem uma conta? <a href="#" className="text-primary font-medium hover:underline">Entre em contato</a></p>
          </div>
        </div>
        <p className="text-center text-secondary-400 text-sm mt-8">© 2026 CreditFlow. Todos os direitos reservados.</p>
      </div>
    </div>
  );
}
