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
    .replace(/[̀-ͯ]/g, '')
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
          <div key={i} className="h-12 bg-kraft-100 rounded-xl animate-pulse" />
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
      <h2 className="font-display text-3xl text-fogueira-dark">⚙️ Configurações</h2>

      {/* Info banner */}
      <div className="flex gap-3 bg-bandeira-yellow/20 border border-bandeira-yellow rounded-2xl p-4">
        <Info size={20} className="text-bandeira-yellowDark flex-shrink-0 mt-0.5" />
        <p className="font-body text-sm text-fogueira-dark">
          Alterações são salvas localmente neste navegador. Use{' '}
          <strong>Exportar / Importar</strong> para sincronizar entre dispositivos.
        </p>
      </div>

      {/* Items table */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-xl text-fogueira-dark">Itens ({itens.length})</h3>
          <button
            onClick={() => setShowAdd((v) => !v)}
            className="inline-flex items-center gap-2 bg-bandeira-green text-white font-body font-bold text-sm px-4 py-2 rounded-full hover:bg-bandeira-greenDark transition-colors active:scale-95"
          >
            <Plus size={16} /> Adicionar
          </button>
        </div>

        {/* Add form */}
        {showAdd && (
          <div className="bg-kraft-100 border-2 border-bandeira-green rounded-2xl p-4 mb-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="col-span-2 sm:col-span-1">
              <label className="font-body text-xs text-fogueira/60 block mb-1">Nome *</label>
              <input
                type="text"
                value={newItem.nome || ''}
                onChange={(e) => setNewItem((p) => ({ ...p, nome: e.target.value }))}
                placeholder="Ex: Feijão 500g"
                className="w-full px-3 py-2 text-sm font-body rounded-lg border border-kraft-200 bg-white focus:outline-none focus:ring-2 focus:ring-bandeira-green"
              />
            </div>
            <div>
              <label className="font-body text-xs text-fogueira/60 block mb-1">Quantidade</label>
              <input
                type="text"
                value={newItem.quantidade || ''}
                onChange={(e) => setNewItem((p) => ({ ...p, quantidade: e.target.value }))}
                placeholder="500g"
                className="w-full px-3 py-2 text-sm font-body rounded-lg border border-kraft-200 bg-white focus:outline-none focus:ring-2 focus:ring-bandeira-green"
              />
            </div>
            <div>
              <label className="font-body text-xs text-fogueira/60 block mb-1">Categoria</label>
              <select
                value={newItem.categoria || 'alimento'}
                onChange={(e) => setNewItem((p) => ({ ...p, categoria: e.target.value as Categoria }))}
                className="w-full px-3 py-2 text-sm font-body rounded-lg border border-kraft-200 bg-white focus:outline-none focus:ring-2 focus:ring-bandeira-green"
              >
                {CATEGORIAS.map((c) => (
                  <option key={c} value={c}>{categoryConfig[c].label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-body text-xs text-fogueira/60 block mb-1">Pontos *</label>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={newItem.pontos ?? 0}
                onChange={(e) => setNewItem((p) => ({ ...p, pontos: Number(e.target.value) }))}
                className="w-full px-3 py-2 text-sm font-body rounded-lg border border-kraft-200 bg-white focus:outline-none focus:ring-2 focus:ring-bandeira-green"
              />
            </div>
            <div>
              <label className="font-body text-xs text-fogueira/60 block mb-1">Preço (R$) *</label>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                step={0.01}
                value={newItem.precoMedio ?? 0}
                onChange={(e) => setNewItem((p) => ({ ...p, precoMedio: Number(e.target.value) }))}
                className="w-full px-3 py-2 text-sm font-body rounded-lg border border-kraft-200 bg-white focus:outline-none focus:ring-2 focus:ring-bandeira-green"
              />
            </div>
            <div className="col-span-2 sm:col-span-3 flex gap-2 justify-end">
              <button
                onClick={() => { setShowAdd(false); setNewItem(emptyNewItem()); }}
                className="font-body text-sm font-bold px-4 py-2 rounded-full bg-kraft-200 text-fogueira-dark hover:bg-kraft-300 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={addNewItem}
                className="inline-flex items-center gap-2 font-body text-sm font-bold px-4 py-2 rounded-full bg-bandeira-green text-white hover:bg-bandeira-greenDark transition-colors"
              >
                <Check size={14} /> Adicionar item
              </button>
            </div>
          </div>
        )}

        {/* Items list */}
        <div className="space-y-2">
          {itens.map((item) => {
            const isEditing = editingId === item.id;
            const cat = categoryConfig[item.categoria];

            if (isEditing) {
              return (
                <div key={item.id} className="bg-bandeira-yellow/10 border-2 border-bandeira-yellow rounded-xl p-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div className="col-span-2">
                    <label className="font-body text-xs text-fogueira/60 block mb-1">Nome</label>
                    <input
                      type="text"
                      value={editBuf.nome || ''}
                      onChange={(e) => setEditBuf((p) => ({ ...p, nome: e.target.value }))}
                      className="w-full px-3 py-1.5 text-sm font-body rounded-lg border border-kraft-200 bg-white focus:outline-none focus:ring-2 focus:ring-bandeira-yellow"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs text-fogueira/60 block mb-1">Qtd</label>
                    <input
                      type="text"
                      value={editBuf.quantidade || ''}
                      onChange={(e) => setEditBuf((p) => ({ ...p, quantidade: e.target.value }))}
                      className="w-full px-3 py-1.5 text-sm font-body rounded-lg border border-kraft-200 bg-white focus:outline-none focus:ring-2 focus:ring-bandeira-yellow"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs text-fogueira/60 block mb-1">Categoria</label>
                    <select
                      value={editBuf.categoria || 'alimento'}
                      onChange={(e) => setEditBuf((p) => ({ ...p, categoria: e.target.value as Categoria }))}
                      className="w-full px-2 py-1.5 text-sm font-body rounded-lg border border-kraft-200 bg-white focus:outline-none focus:ring-2 focus:ring-bandeira-yellow"
                    >
                      {CATEGORIAS.map((c) => (
                        <option key={c} value={c}>{categoryConfig[c].label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-body text-xs text-fogueira/60 block mb-1">Pontos</label>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      value={editBuf.pontos ?? 0}
                      onChange={(e) => setEditBuf((p) => ({ ...p, pontos: Number(e.target.value) }))}
                      className="w-full px-3 py-1.5 text-sm font-body rounded-lg border border-kraft-200 bg-white focus:outline-none focus:ring-2 focus:ring-bandeira-yellow"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs text-fogueira/60 block mb-1">Preço (R$)</label>
                    <input
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step={0.01}
                      value={editBuf.precoMedio ?? 0}
                      onChange={(e) => setEditBuf((p) => ({ ...p, precoMedio: Number(e.target.value) }))}
                      className="w-full px-3 py-1.5 text-sm font-body rounded-lg border border-kraft-200 bg-white focus:outline-none focus:ring-2 focus:ring-bandeira-yellow"
                    />
                  </div>
                  <div className="col-span-2 flex gap-2 items-end">
                    <button
                      onClick={cancelEdit}
                      className="flex-1 inline-flex items-center justify-center gap-1 font-body text-sm font-bold px-3 py-1.5 rounded-full bg-kraft-200 text-fogueira-dark hover:bg-kraft-300 transition-colors"
                    >
                      <X size={13} /> Cancelar
                    </button>
                    <button
                      onClick={confirmEdit}
                      className="flex-1 inline-flex items-center justify-center gap-1 font-body text-sm font-bold px-3 py-1.5 rounded-full bg-bandeira-yellow text-fogueira-dark hover:bg-bandeira-yellowDark hover:text-white transition-colors"
                    >
                      <Save size={13} /> Salvar
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={item.id}
                className="flex items-center gap-3 bg-kraft-100 rounded-xl px-4 py-3 group"
              >
                <span className={`w-2 h-2 rounded-full flex-shrink-0`} style={{ backgroundColor: cat.dotColor }} />
                <div className="flex-1 min-w-0">
                  <p className="font-body font-semibold text-sm text-fogueira-dark truncate">
                    {item.nome}
                    <span className="font-normal text-fogueira/50 ml-1 text-xs">({item.quantidade})</span>
                  </p>
                  <p className="font-body text-xs text-fogueira/60">
                    {cat.label} · {item.pontos} pts · R$ {item.precoMedio.toFixed(2).replace('.', ',')}
                  </p>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => startEdit(item)}
                    aria-label={`Editar ${item.nome}`}
                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-bandeira-yellow/20 hover:bg-bandeira-yellow text-fogueira-dark transition-colors"
                  >
                    <Edit3 size={14} />
                  </button>
                  <button
                    onClick={() => deleteItem(item.id)}
                    aria-label={`Excluir ${item.nome}`}
                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-bandeira-red/10 hover:bg-bandeira-red hover:text-white text-fogueira-dark transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Backup */}
      <section className="bg-kraft-100 rounded-2xl p-6 space-y-4">
        <h3 className="font-display text-xl text-fogueira-dark">📂 Backup e Restauração</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={handleExport}
            className="flex items-center justify-center gap-2 bg-bandeira-green text-white font-body font-bold py-3 px-5 rounded-2xl shadow-chunky-sm hover:bg-bandeira-greenDark hover:scale-105 active:scale-95 transition-all"
          >
            <Download size={18} /> Exportar JSON
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-2 bg-bandeira-yellow text-fogueira-dark font-body font-bold py-3 px-5 rounded-2xl shadow-chunky-sm hover:bg-bandeira-yellowDark hover:text-white hover:scale-105 active:scale-95 transition-all"
          >
            <Upload size={18} /> Importar JSON
          </button>
          <button
            onClick={() => setShowResetModal(true)}
            className="flex items-center justify-center gap-2 bg-kraft-200 text-fogueira-dark font-body font-bold py-3 px-5 rounded-2xl shadow-chunky-sm hover:bg-bandeira-red hover:text-white hover:scale-105 active:scale-95 transition-all"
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
      <section className="bg-kraft-100 rounded-2xl p-6 space-y-4">
        <h3 className="font-display text-xl text-fogueira-dark">🎪 Dados do Evento</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-body text-xs text-fogueira/60 block mb-1">Nome do Evento</label>
            <input
              type="text"
              value={evento.nome}
              onChange={(e) => setEvento((p) => ({ ...p, nome: e.target.value }))}
              className="w-full px-3 py-2 text-sm font-body rounded-lg border border-kraft-200 bg-white focus:outline-none focus:ring-2 focus:ring-bandeira-yellow"
            />
          </div>
          <div>
            <label className="font-body text-xs text-fogueira/60 block mb-1">Escola</label>
            <input
              type="text"
              value={evento.escola}
              onChange={(e) => setEvento((p) => ({ ...p, escola: e.target.value }))}
              className="w-full px-3 py-2 text-sm font-body rounded-lg border border-kraft-200 bg-white focus:outline-none focus:ring-2 focus:ring-bandeira-yellow"
            />
          </div>
          <div>
            <label className="font-body text-xs text-fogueira/60 block mb-1">Ano</label>
            <input
              type="number"
              inputMode="numeric"
              value={evento.ano}
              onChange={(e) => setEvento((p) => ({ ...p, ano: Number(e.target.value) }))}
              className="w-full px-3 py-2 text-sm font-body rounded-lg border border-kraft-200 bg-white focus:outline-none focus:ring-2 focus:ring-bandeira-yellow"
            />
          </div>
        </div>
        <button
          onClick={() => saveEvento(evento)}
          className="inline-flex items-center gap-2 bg-bandeira-yellow text-fogueira-dark font-body font-bold text-sm px-5 py-2 rounded-full hover:bg-bandeira-yellowDark hover:text-white transition-colors active:scale-95"
        >
          <Save size={15} /> Salvar Evento
        </button>
      </section>

      {/* Reset modal */}
      <Modal open={showResetModal} title="Restaurar Padrões" onClose={() => setShowResetModal(false)}>
        <p className="font-body text-fogueira mb-2">
          Isso vai <strong>apagar todas as suas configurações</strong> (itens, carrinho e dados do evento) e restaurar os valores iniciais.
        </p>
        <p className="font-body text-sm text-fogueira/60 mb-6">
          Se quiser manter suas configurações, <button onClick={() => { setShowResetModal(false); handleExport(); }} className="text-bandeira-red underline">exporte um backup</button> antes.
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={() => setShowResetModal(false)}
            className="font-body font-bold text-sm px-5 py-2 rounded-full bg-kraft-200 text-fogueira-dark hover:bg-kraft-300 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 font-body font-bold text-sm px-5 py-2 rounded-full bg-bandeira-red text-white hover:bg-bandeira-redDark transition-colors"
          >
            <RotateCcw size={14} /> Restaurar
          </button>
        </div>
      </Modal>

      {/* Import modal */}
      <Modal open={showImportModal} title="Importar JSON" onClose={() => { setShowImportModal(false); setImportError(''); }} maxWidth="max-w-lg">
        {importPreviewCount > 0 ? (
          <p className="font-body text-sm text-fogueira mb-4">
            Arquivo detectado com <strong>{importPreviewCount} itens</strong>. Isso vai substituir os <strong>{itens.length} itens</strong> atuais.
          </p>
        ) : (
          <p className="font-body text-sm text-fogueira/60 mb-4">Nenhum item detectado no arquivo.</p>
        )}
        {importError && (
          <p className="font-body text-sm text-bandeira-red bg-bandeira-red/10 rounded-lg px-3 py-2 mb-4">
            {importError}
          </p>
        )}
        <div className="flex gap-3 justify-end">
          <button
            onClick={() => { setShowImportModal(false); setImportError(''); }}
            className="font-body font-bold text-sm px-5 py-2 rounded-full bg-kraft-200 text-fogueira-dark hover:bg-kraft-300 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={confirmImport}
            disabled={importPreviewCount === 0}
            className="inline-flex items-center gap-2 font-body font-bold text-sm px-5 py-2 rounded-full bg-bandeira-green text-white hover:bg-bandeira-greenDark disabled:opacity-40 transition-colors"
          >
            <Check size={14} /> Importar
          </button>
        </div>
      </Modal>
    </div>
  );
}
