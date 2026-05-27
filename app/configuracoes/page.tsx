'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Info, Download, Upload, RotateCcw, Plus, Trash2, Check, X, Edit3, Save } from 'lucide-react';
import type { Item, Categoria, Evento } from '@/lib/types';
import {
  getItens,
  salvarItens,
  getEvento,
  salvarEvento,
  exportarJSON,
  importarJSON,
  resetarParaSeed,
} from '@/lib/storage';
import { categoryConfig } from '@/lib/categoryConfig';
import { useToast } from '@/components/ToastProvider';
import Modal from '@/components/Modal';

const CATEGORIAS: Categoria[] = ['alimento', 'bebida', 'condimento', 'descartavel'];

function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const emptyNewItem = (): Partial<Item> => ({
  nome: '',
  quantidade: '',
  categoria: 'alimento',
  pontos: 0,
  precoMedio: 0,
  icone: 'package',
});

export default function ConfiguracoesPage() {
  const [mounted, setMounted] = useState(false);
  const [itens, setItens] = useState<Item[]>([]);
  const [evento, setEvento] = useState<Evento>({ nome: '', escola: '', ano: 2026, versaoDados: '1.0.0' });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editBuf, setEditBuf] = useState<Partial<Item>>({});
  const [newItem, setNewItem] = useState<Partial<Item>>(emptyNewItem());
  const [showAdd, setShowAdd] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { addToast } = useToast();

  useEffect(() => {
    setItens(getItens());
    setEvento(getEvento());
    setMounted(true);
  }, []);

  const debouncedSave = useCallback(
    (next: Item[]) => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(() => {
        salvarItens(next);
        addToast('Salvo ✓', 'success');
      }, 500);
    },
    [addToast]
  );

  const startEdit = (item: Item) => {
    setEditingId(item.id);
    setEditBuf({ ...item });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditBuf({});
  };

  const confirmEdit = () => {
    if (!editingId) return;
    const pontos = Number(editBuf.pontos);
    const preco = Number(editBuf.precoMedio);
    if (!editBuf.nome || editBuf.nome.length < 2) {
      addToast('Nome deve ter ao menos 2 caracteres.', 'error');
      return;
    }
    if (isNaN(pontos) || pontos < 0) {
      addToast('Pontos devem ser um número ≥ 0.', 'error');
      return;
    }
    if (isNaN(preco) || preco < 0) {
      addToast('Preço deve ser um número ≥ 0.', 'error');
      return;
    }
    const next = itens.map((i) =>
      i.id === editingId
        ? { ...i, ...editBuf, pontos, precoMedio: Math.round(preco * 100) / 100 }
        : i
    );
    setItens(next);
    debouncedSave(next);
    setEditingId(null);
    setEditBuf({});
  };

  const deleteItem = (id: string) => {
    const next = itens.filter((i) => i.id !== id);
    setItens(next);
    debouncedSave(next);
  };

  const addNewItem = () => {
    if (!newItem.nome || newItem.nome.length < 2) {
      addToast('Nome deve ter ao menos 2 caracteres.', 'error');
      return;
    }
    const pontos = Number(newItem.pontos);
    const preco = Number(newItem.precoMedio);
    if (isNaN(pontos) || pontos < 0) {
      addToast('Pontos inválidos.', 'error');
      return;
    }
    if (isNaN(preco) || preco < 0) {
      addToast('Preço inválido.', 'error');
      return;
    }
    const id = slugify(newItem.nome);
    if (itens.some((i) => i.id === id)) {
      addToast(`ID "${id}" já existe. Escolha outro nome.`, 'error');
      return;
    }
    const item: Item = {
      id,
      nome: newItem.nome,
      quantidade: newItem.quantidade || 'Un.',
      categoria: (newItem.categoria as Categoria) || 'alimento',
      pontos,
      precoMedio: Math.round(preco * 100) / 100,
      icone: newItem.icone || 'package',
    };
    const next = [...itens, item];
    setItens(next);
    debouncedSave(next);
    setNewItem(emptyNewItem());
    setShowAdd(false);
  };

  const handleExport = () => {
    const json = exportarJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const date = new Date().toISOString().slice(0, 10);
    a.download = `gincana-2026-config-${date}.json`;
    a.click();
    URL.revokeObjectURL(url);
    addToast('Exportado com sucesso!', 'success');
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      setImportText(text);
      setImportError('');
      setShowImportModal(true);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const confirmImport = () => {
    const result = importarJSON(importText);
    if (!result.sucesso) {
      setImportError(result.erro ?? 'Erro desconhecido.');
      return;
    }
    setItens(getItens());
    setEvento(getEvento());
    setShowImportModal(false);
    setImportText('');
    addToast('Importado com sucesso!', 'success');
  };

  const handleReset = () => {
    resetarParaSeed();
    setItens(getItens());
    setEvento(getEvento());
    setShowResetModal(false);
    addToast('Restaurado para os valores padrão.', 'info');
  };

  const saveEvento = (ev: Evento) => {
    setEvento(ev);
    salvarEvento(ev);
    addToast('Dados do evento salvos.', 'success');
  };

  if (!mounted) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-12 glass-panel animate-pulse bg-white/5 border-white/5" />
        ))}
      </div>
    );
  }

  // Import preview
  let importPreviewCount = 0;
  try {
    const d = JSON.parse(importText || '{}') as { itens?: unknown[] };
    importPreviewCount = Array.isArray(d.itens) ? d.itens.length : 0;
  } catch {
    /* noop */
  }

  return (
    <div className="space-y-10 max-w-4xl mx-auto">
      <h2 className="font-display text-3xl text-white flex items-center gap-2">
        <span className="text-neon-yellow drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]">⚙️</span> Configurações
      </h2>

      {/* Info banner */}
      <div className="flex gap-3 bg-neon-yellow/10 border border-neon-yellow/30 rounded-2xl p-4 shadow-[0_0_15px_rgba(255,215,0,0.1)]">
        <Info size={20} className="text-neon-yellow flex-shrink-0 mt-0.5" />
        <p className="font-body text-sm text-slate-300">
          Alterações são salvas localmente neste navegador. Use{' '}
          <strong className="text-neon-yellow font-bold">Exportar / Importar</strong> para sincronizar entre dispositivos.
        </p>
      </div>

      {/* Items table */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-xl text-white">Itens ({itens.length})</h3>
          <button
            onClick={() => setShowAdd((v) => !v)}
            className="inline-flex items-center gap-2 bg-neon-green/20 border border-neon-green/50 text-neon-green font-body font-bold text-sm px-4 py-2 rounded-full hover:bg-neon-green hover:text-night-900 shadow-[0_0_10px_rgba(0,255,163,0.3)] hover:shadow-[0_0_20px_rgba(0,255,163,0.5)] transition-all duration-300 active:scale-95"
          >
            <Plus size={16} /> Adicionar
          </button>
        </div>

        {/* Add form */}
        {showAdd && (
          <div className="bg-white/5 backdrop-blur-md border border-neon-green/30 rounded-2xl p-5 mb-5 grid grid-cols-2 sm:grid-cols-3 gap-4 shadow-[0_0_20px_rgba(0,255,163,0.1)]">
            <div className="col-span-2 sm:col-span-1">
              <label className="font-body text-xs text-slate-400 block mb-1">Nome *</label>
              <input
                type="text"
                value={newItem.nome || ''}
                onChange={(e) => setNewItem((p) => ({ ...p, nome: e.target.value }))}
                placeholder="Ex: Feijão 500g"
                className="w-full px-3 py-2 text-sm font-body rounded-lg border border-white/10 bg-night-900/50 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-neon-green focus:border-neon-green transition-all"
              />
            </div>
            <div>
              <label className="font-body text-xs text-slate-400 block mb-1">Quantidade</label>
              <input
                type="text"
                value={newItem.quantidade || ''}
                onChange={(e) => setNewItem((p) => ({ ...p, quantidade: e.target.value }))}
                placeholder="500g"
                className="w-full px-3 py-2 text-sm font-body rounded-lg border border-white/10 bg-night-900/50 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-neon-green transition-all"
              />
            </div>
            <div>
              <label className="font-body text-xs text-slate-400 block mb-1">Categoria</label>
              <select
                value={newItem.categoria || 'alimento'}
                onChange={(e) => setNewItem((p) => ({ ...p, categoria: e.target.value as Categoria }))}
                className="w-full px-3 py-2 text-sm font-body rounded-lg border border-white/10 bg-night-900/50 text-white focus:outline-none focus:ring-2 focus:ring-neon-green transition-all"
              >
                {CATEGORIAS.map((c) => (
                  <option key={c} value={c} className="bg-night-900">{categoryConfig[c].label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-body text-xs text-slate-400 block mb-1">Pontos *</label>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={newItem.pontos ?? 0}
                onChange={(e) => setNewItem((p) => ({ ...p, pontos: Number(e.target.value) }))}
                className="w-full px-3 py-2 text-sm font-body rounded-lg border border-white/10 bg-night-900/50 text-white focus:outline-none focus:ring-2 focus:ring-neon-green transition-all"
              />
            </div>
            <div>
              <label className="font-body text-xs text-slate-400 block mb-1">Preço (R$) *</label>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                step={0.01}
                value={newItem.precoMedio ?? 0}
                onChange={(e) => setNewItem((p) => ({ ...p, precoMedio: Number(e.target.value) }))}
                className="w-full px-3 py-2 text-sm font-body rounded-lg border border-white/10 bg-night-900/50 text-white focus:outline-none focus:ring-2 focus:ring-neon-green transition-all"
              />
            </div>
            <div className="col-span-2 sm:col-span-3 flex gap-3 justify-end pt-2 border-t border-white/10">
              <button
                onClick={() => { setShowAdd(false); setNewItem(emptyNewItem()); }}
                className="font-body text-sm font-bold px-5 py-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={addNewItem}
                className="inline-flex items-center gap-2 font-body text-sm font-bold px-5 py-2 rounded-full bg-neon-green text-night-900 shadow-[0_0_15px_rgba(0,255,163,0.4)] hover:shadow-[0_0_20px_rgba(0,255,163,0.6)] hover:bg-white transition-all"
              >
                <Check size={16} /> Adicionar item
              </button>
            </div>
          </div>
        )}

        {/* Items list */}
        <div className="space-y-3">
          {itens.map((item) => {
            const isEditing = editingId === item.id;
            const cat = categoryConfig[item.categoria];

            if (isEditing) {
              return (
                <div key={item.id} className="bg-neon-yellow/5 border border-neon-yellow/30 rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 shadow-[0_0_20px_rgba(255,215,0,0.1)]">
                  <div className="col-span-2">
                    <label className="font-body text-xs text-slate-400 block mb-1">Nome</label>
                    <input
                      type="text"
                      value={editBuf.nome || ''}
                      onChange={(e) => setEditBuf((p) => ({ ...p, nome: e.target.value }))}
                      className="w-full px-3 py-1.5 text-sm font-body rounded-lg border border-neon-yellow/30 bg-night-900 text-white focus:outline-none focus:ring-2 focus:ring-neon-yellow"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs text-slate-400 block mb-1">Qtd</label>
                    <input
                      type="text"
                      value={editBuf.quantidade || ''}
                      onChange={(e) => setEditBuf((p) => ({ ...p, quantidade: e.target.value }))}
                      className="w-full px-3 py-1.5 text-sm font-body rounded-lg border border-neon-yellow/30 bg-night-900 text-white focus:outline-none focus:ring-2 focus:ring-neon-yellow"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs text-slate-400 block mb-1">Categoria</label>
                    <select
                      value={editBuf.categoria || 'alimento'}
                      onChange={(e) => setEditBuf((p) => ({ ...p, categoria: e.target.value as Categoria }))}
                      className="w-full px-2 py-1.5 text-sm font-body rounded-lg border border-neon-yellow/30 bg-night-900 text-white focus:outline-none focus:ring-2 focus:ring-neon-yellow"
                    >
                      {CATEGORIAS.map((c) => (
                        <option key={c} value={c} className="bg-night-900">{categoryConfig[c].label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-body text-xs text-slate-400 block mb-1">Pontos</label>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      value={editBuf.pontos ?? 0}
                      onChange={(e) => setEditBuf((p) => ({ ...p, pontos: Number(e.target.value) }))}
                      className="w-full px-3 py-1.5 text-sm font-body rounded-lg border border-neon-yellow/30 bg-night-900 text-white focus:outline-none focus:ring-2 focus:ring-neon-yellow"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs text-slate-400 block mb-1">Preço (R$)</label>
                    <input
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step={0.01}
                      value={editBuf.precoMedio ?? 0}
                      onChange={(e) => setEditBuf((p) => ({ ...p, precoMedio: Number(e.target.value) }))}
                      className="w-full px-3 py-1.5 text-sm font-body rounded-lg border border-neon-yellow/30 bg-night-900 text-white focus:outline-none focus:ring-2 focus:ring-neon-yellow"
                    />
                  </div>
                  <div className="col-span-2 flex gap-2 items-end pt-1">
                    <button
                      onClick={cancelEdit}
                      className="flex-1 inline-flex items-center justify-center gap-2 font-body text-sm font-bold px-3 py-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
                    >
                      <X size={14} /> Cancelar
                    </button>
                    <button
                      onClick={confirmEdit}
                      className="flex-1 inline-flex items-center justify-center gap-2 font-body text-sm font-bold px-3 py-2 rounded-full bg-neon-yellow text-night-900 shadow-[0_0_10px_rgba(255,215,0,0.4)] hover:shadow-[0_0_15px_rgba(255,215,0,0.6)] hover:bg-white transition-all"
                    >
                      <Save size={14} /> Salvar
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={item.id}
                className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-xl px-4 py-3 group hover:bg-white/10 transition-colors"
              >
                <span className={`w-3 h-3 rounded-full flex-shrink-0 shadow-lg`} style={{ backgroundColor: cat.dotColor, boxShadow: `0 0 10px ${cat.dotColor}` }} />
                <div className="flex-1 min-w-0">
                  <p className="font-body font-bold text-sm text-white truncate">
                    {item.nome}
                    <span className="font-normal text-slate-400 ml-1 text-xs">({item.quantidade})</span>
                  </p>
                  <p className="font-body text-xs text-slate-400 mt-0.5">
                    {cat.label} · <span className="text-white font-semibold">{item.pontos} pts</span> · R$ {item.precoMedio.toFixed(2).replace('.', ',')}
                  </p>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => startEdit(item)}
                    aria-label={`Editar ${item.nome}`}
                    className="w-9 h-9 flex items-center justify-center rounded-lg bg-neon-yellow/10 text-neon-yellow border border-neon-yellow/20 hover:bg-neon-yellow hover:text-night-900 transition-all"
                  >
                    <Edit3 size={16} />
                  </button>
                  <button
                    onClick={() => deleteItem(item.id)}
                    aria-label={`Excluir ${item.nome}`}
                    className="w-9 h-9 flex items-center justify-center rounded-lg bg-neon-red/10 text-neon-red border border-neon-red/20 hover:bg-neon-red hover:text-white transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Backup */}
      <section className="bg-white/5 border border-white/5 backdrop-blur-md rounded-3xl p-6 sm:p-8 space-y-6">
        <h3 className="font-display text-2xl text-white">📂 Backup e Restauração</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            onClick={handleExport}
            className="flex items-center justify-center gap-2 bg-neon-green/10 border border-neon-green/30 text-neon-green font-body font-bold py-3 px-5 rounded-2xl shadow-[0_0_15px_rgba(0,255,163,0.1)] hover:bg-neon-green hover:text-night-900 hover:shadow-[0_0_20px_rgba(0,255,163,0.3)] hover:scale-105 active:scale-95 transition-all"
          >
            <Download size={18} /> Exportar JSON
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-2 bg-neon-yellow/10 border border-neon-yellow/30 text-neon-yellow font-body font-bold py-3 px-5 rounded-2xl shadow-[0_0_15px_rgba(255,215,0,0.1)] hover:bg-neon-yellow hover:text-night-900 hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:scale-105 active:scale-95 transition-all"
          >
            <Upload size={18} /> Importar JSON
          </button>
          <button
            onClick={() => setShowResetModal(true)}
            className="flex items-center justify-center gap-2 bg-neon-red/10 border border-neon-red/30 text-neon-red font-body font-bold py-3 px-5 rounded-2xl shadow-[0_0_15px_rgba(255,42,84,0.1)] hover:bg-neon-red hover:text-white hover:shadow-[0_0_20px_rgba(255,42,84,0.3)] hover:scale-105 active:scale-95 transition-all"
          >
            <RotateCcw size={18} /> Restaurar Padrões
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleFileSelect}
          className="hidden"
          aria-label="Selecionar arquivo JSON para importar"
        />
      </section>

      {/* Event data */}
      <section className="bg-white/5 border border-white/5 backdrop-blur-md rounded-3xl p-6 sm:p-8 space-y-6">
        <h3 className="font-display text-2xl text-white">🎪 Dados do Evento</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="font-body text-xs text-slate-400 block mb-1">Nome do Evento</label>
            <input
              type="text"
              value={evento.nome}
              onChange={(e) => setEvento((p) => ({ ...p, nome: e.target.value }))}
              className="w-full px-4 py-3 text-sm font-body rounded-xl border border-white/10 bg-night-900/50 text-white focus:outline-none focus:ring-2 focus:ring-neon-yellow focus:border-neon-yellow transition-all"
            />
          </div>
          <div>
            <label className="font-body text-xs text-slate-400 block mb-1">Escola</label>
            <input
              type="text"
              value={evento.escola}
              onChange={(e) => setEvento((p) => ({ ...p, escola: e.target.value }))}
              className="w-full px-4 py-3 text-sm font-body rounded-xl border border-white/10 bg-night-900/50 text-white focus:outline-none focus:ring-2 focus:ring-neon-yellow focus:border-neon-yellow transition-all"
            />
          </div>
          <div>
            <label className="font-body text-xs text-slate-400 block mb-1">Ano</label>
            <input
              type="number"
              inputMode="numeric"
              value={evento.ano}
              onChange={(e) => setEvento((p) => ({ ...p, ano: Number(e.target.value) }))}
              className="w-full px-4 py-3 text-sm font-body rounded-xl border border-white/10 bg-night-900/50 text-white focus:outline-none focus:ring-2 focus:ring-neon-yellow focus:border-neon-yellow transition-all"
            />
          </div>
        </div>
        <button
          onClick={() => saveEvento(evento)}
          className="inline-flex items-center gap-2 bg-neon-yellow text-night-900 font-body font-bold text-sm px-6 py-3 rounded-full hover:bg-white shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_20px_rgba(255,255,255,0.5)] transition-all active:scale-95"
        >
          <Save size={16} /> Salvar Evento
        </button>
      </section>

      {/* Reset modal */}
      <Modal open={showResetModal} title="Restaurar Padrões" onClose={() => setShowResetModal(false)}>
        <p className="font-body text-slate-300 mb-2">
          Isso vai <strong className="text-white">apagar todas as suas configurações</strong> (itens, carrinho e dados do evento) e restaurar os valores iniciais.
        </p>
        <p className="font-body text-sm text-slate-400 mb-8">
          Se quiser manter suas configurações, <button onClick={() => { setShowResetModal(false); handleExport(); }} className="text-neon-yellow underline decoration-neon-yellow/50 hover:text-white transition-colors">exporte um backup</button> antes.
        </p>
        <div className="flex gap-3 justify-end pt-4 border-t border-white/10">
          <button
            onClick={() => setShowResetModal(false)}
            className="font-body font-bold text-sm px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 font-body font-bold text-sm px-6 py-3 rounded-full bg-neon-red text-white hover:bg-neon-redDark shadow-[0_0_15px_rgba(255,42,84,0.4)] transition-colors"
          >
            <RotateCcw size={16} /> Restaurar
          </button>
        </div>
      </Modal>

      {/* Import modal */}
      <Modal open={showImportModal} title="Importar JSON" onClose={() => { setShowImportModal(false); setImportError(''); }} maxWidth="max-w-lg">
        {importPreviewCount > 0 ? (
          <p className="font-body text-sm text-slate-300 mb-6">
            Arquivo detectado com <strong className="text-neon-yellow">{importPreviewCount} itens</strong>. Isso vai substituir os <strong className="text-neon-red">{itens.length} itens</strong> atuais.
          </p>
        ) : (
          <p className="font-body text-sm text-slate-500 mb-6">Nenhum item detectado no arquivo.</p>
        )}
        {importError && (
          <p className="font-body text-sm text-neon-red bg-neon-red/10 border border-neon-red/20 rounded-xl px-4 py-3 mb-6">
            {importError}
          </p>
        )}
        <div className="flex gap-3 justify-end pt-4 border-t border-white/10">
          <button
            onClick={() => { setShowImportModal(false); setImportError(''); }}
            className="font-body font-bold text-sm px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={confirmImport}
            disabled={importPreviewCount === 0}
            className="inline-flex items-center gap-2 font-body font-bold text-sm px-6 py-3 rounded-full bg-neon-green text-night-900 shadow-[0_0_15px_rgba(0,255,163,0.3)] hover:bg-white disabled:opacity-40 transition-colors"
          >
            <Check size={16} /> Importar
          </button>
        </div>
      </Modal>
    </div>
  );
}
