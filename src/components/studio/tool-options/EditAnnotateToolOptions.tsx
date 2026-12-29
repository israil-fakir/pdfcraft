'use client';

import React from 'react';
import {
  Type,
  Palette,
  QrCode,
  PenTool,
  FileX2,
  Trash2,
  Sparkles,
  BookOpenCheck,
  BookmarkCheck,
} from 'lucide-react';
import { getStudioText } from '@/config/studio-text';

interface EditAnnotateToolOptionsProps {
  toolId: string;
  options: Record<string, any>;
  onChange: (key: string, value: any) => void;
  totalPages?: number;
  locale?: string;
}

export function EditAnnotateToolOptions({
  toolId,
  options,
  onChange,
  totalPages = 1,
  locale = 'en',
}: EditAnnotateToolOptionsProps) {
  const validLocale = (locale as string) || 'en';
  const ui = getStudioText(validLocale).edit;

  switch (toolId) {
    case 'text-color': {
      const color = options.color || '#0000ff';
      const mode = options.mode || 'dark';
      const threshold = options.threshold ?? 128;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.textColorSettings}
            </label>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">{ui.targetColor}</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => onChange('color', e.target.value)}
                  className="w-7 h-7 rounded border border-border cursor-pointer p-0.5"
                />
                <span className="font-mono text-muted-foreground">{color}</span>
              </div>
            </div>
            <div className="space-y-1.5 pt-2">
              <label className="text-xs text-muted-foreground">{ui.tintMode}</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'dark', label: ui.darkText },
                  { id: 'light', label: ui.lightText },
                  { id: 'custom', label: ui.threshold },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onChange('mode', m.id)}
                    className={`py-1.5 px-2 text-xs rounded-lg border text-center ${
                      mode === m.id
                        ? 'border-primary bg-primary/10 text-primary font-medium'
                        : 'border-border/60 hover:bg-muted/50'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
            {mode === 'custom' && (
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between text-xs">
                  <span>{ui.luminanceThreshold}</span>
                  <span className="font-semibold text-primary">{threshold}</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="220"
                  value={threshold}
                  onChange={(e) => onChange('threshold', parseInt(e.target.value) || 128)}
                  className="w-full accent-primary"
                />
              </div>
            )}
          </div>
        </div>
      );
    }

    case 'background-color': {
      const color = options.color || '#fdf6e2';
      const opacity = options.opacity ?? 0.8;
      const mode = options.mode || 'replace-white';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.backgroundTint}
            </label>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">{ui.backgroundColor}</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => onChange('color', e.target.value)}
                  className="w-7 h-7 rounded border border-border cursor-pointer p-0.5"
                />
                <span className="font-mono text-muted-foreground">{color}</span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {[
                { hex: '#fdf6e2', name: ui.parchment },
                { hex: '#e8f5e9', name: ui.softGreen },
                { hex: '#e3f2fd', name: ui.softBlue },
                { hex: '#ffffff', name: ui.white },
              ].map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => onChange('color', c.hex)}
                  className="py-1 px-1 rounded border text-[11px] text-center"
                  style={{ backgroundColor: c.hex + '40' }}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs">
                <span>{ui.opacity}</span>
                <span className="font-semibold text-primary">{Math.round(opacity * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="1.0"
                step="0.05"
                value={opacity}
                onChange={(e) => onChange('opacity', parseFloat(e.target.value))}
                className="w-full accent-primary"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'interactive-toc-generator': {
      const title = options.title || ui.interactiveTableOfContents;
      const insertIndex = options.insertIndex ?? 1;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.interactiveTocGenerator}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-foreground font-medium">{ui.tocHeaderTitle}</label>
              <input
                type="text"
                value={title}
                onChange={(e) => onChange('title', e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-background"
              />
            </div>
            <div className="space-y-1.5 pt-1 text-xs">
              <label className="text-muted-foreground block mb-1">{ui.insertBeforePage}</label>
              <select
                value={insertIndex}
                onChange={(e) => onChange('insertIndex', parseInt(e.target.value) || 1)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
              >
                <option value={1}>{ui.insertAtPage1Beginning}</option>
                <option value={2}>{ui.insertAfterCoverPage2}</option>
              </select>
            </div>
          </div>
        </div>
      );
    }

    case 'bookmarks-auto-generator': {
      const strategy = options.strategy || 'font-size';
      const minFontSize = options.minFontSize ?? 14;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.automaticBookmarksGenerator}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{ui.detectionStrategy}</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'font-size', label: ui.fontSize },
                  { id: 'bold', label: ui.boldText },
                  { id: 'numbered', label: ui.numbered },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onChange('strategy', s.id)}
                    className={`py-1.5 px-2 text-xs rounded-lg border text-center ${
                      strategy === s.id
                        ? 'border-primary bg-primary/10 text-primary font-medium'
                        : 'border-border/60 hover:bg-muted/50'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs">
                <span>{ui.minHeaderSizePt}</span>
                <span className="font-semibold text-primary">{minFontSize} pt</span>
              </div>
              <input
                type="range"
                min="10"
                max="24"
                value={minFontSize}
                onChange={(e) => onChange('minFontSize', parseInt(e.target.value) || 14)}
                className="w-full accent-primary"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'batch-barcode-injector': {
      const barcodeType = options.barcodeType || 'qrcode';
      const value = options.value || 'https://pdfcraft.com';
      const xPos = options.xPos ?? 0.8;
      const yPos = options.yPos ?? 0.8;
      const width = options.width ?? 80;
      const height = options.height ?? 80;
      const pageRange = options.pageRange || 'all';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.barcodeInjector}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'qrcode', label: ui.qrCode },
                { id: 'code128', label: 'Code 128' },
                { id: 'ean13', label: 'EAN-13' },
              ].map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => onChange('barcodeType', b.id)}
                  className={`py-1.5 px-2 text-xs rounded-lg border text-center ${
                    barcodeType === b.id
                      ? 'border-primary bg-primary/10 text-primary font-medium'
                      : 'border-border/60 hover:bg-muted/50'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
            <div className="space-y-1.5 pt-1">
              <label className="text-xs text-foreground font-medium">{ui.barcodeData}</label>
              <input
                type="text"
                value={value}
                onChange={(e) => onChange('value', e.target.value)}
                placeholder="https://example.com"
                className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-background"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.xPos01}</label>
                <input
                  type="number"
                  step="0.05"
                  min="0"
                  max="1"
                  value={xPos}
                  onChange={(e) => onChange('xPos', parseFloat(e.target.value) || 0.8)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.yPos01}</label>
                <input
                  type="number"
                  step="0.05"
                  min="0"
                  max="1"
                  value={yPos}
                  onChange={(e) => onChange('yPos', parseFloat(e.target.value) || 0.8)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'signature-ink-optimizer': {
      const threshold = options.threshold ?? 200;
      const inkType = options.inkType || 'auto';
      const contrast = options.contrast ?? 1.5;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.signatureInkOptimizer}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{ui.inkType}</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'auto', label: ui.auto },
                  { id: 'blue', label: ui.blueInk },
                  { id: 'black', label: ui.blackInk },
                ].map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() => onChange('inkType', k.id)}
                    className={`py-1.5 px-2 text-xs rounded-lg border text-center ${
                      inkType === k.id
                        ? 'border-primary bg-primary/10 text-primary font-medium'
                        : 'border-border/60 hover:bg-muted/50'
                    }`}
                  >
                    {k.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs">
                <span>{ui.noiseFilterThreshold}</span>
                <span className="font-semibold text-primary">{threshold}</span>
              </div>
              <input
                type="range"
                min="120"
                max="240"
                value={threshold}
                onChange={(e) => onChange('threshold', parseInt(e.target.value) || 200)}
                className="w-full accent-primary"
              />
            </div>
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs">
                <span>{ui.contrastBooster}</span>
                <span className="font-semibold text-primary">{contrast}x</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="3.0"
                step="0.1"
                value={contrast}
                onChange={(e) => onChange('contrast', parseFloat(e.target.value))}
                className="w-full accent-primary"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'remove-blank-pages': {
      const threshold = options.threshold ?? 99;
      const filterMode = options.filterMode || 'all';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.removeBlankPages}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{ui.scanScope}</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'all', label: ui.allPages },
                  { id: 'even', label: ui.evenBacks },
                  { id: 'odd', label: ui.oddOnly },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onChange('filterMode', f.id)}
                    className={`py-1.5 px-2 text-xs rounded-lg border text-center ${
                      filterMode === f.id
                        ? 'border-primary bg-primary/10 text-primary font-medium'
                        : 'border-border/60 hover:bg-muted/50'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs">
                <span>{ui.blanknessThreshold}</span>
                <span className="font-semibold text-primary">{threshold}%</span>
              </div>
              <input
                type="range"
                min="90"
                max="99.9"
                step="0.5"
                value={threshold}
                onChange={(e) => onChange('threshold', parseFloat(e.target.value))}
                className="w-full accent-primary"
              />
              <p className="text-[11px] text-muted-foreground">
                {ui.higherValueDetectsCleanerPages99}
              </p>
            </div>
          </div>
        </div>
      );
    }

    case 'remove-annotations': {
      const removeAll = options.removeAll ?? true;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.removeAnnotations}
            </label>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">{ui.removeAllAnnotations}</span>
              <input
                type="checkbox"
                checked={removeAll}
                onChange={(e) => onChange('removeAll', e.target.checked)}
                className="w-4 h-4 rounded text-primary"
              />
            </div>
            <p className="text-[11px] text-muted-foreground">
              {ui.removesHighlightsUnderlinesStickyNotesAnd}
            </p>
          </div>
        </div>
      );
    }

    case 'edit-pdf': {
      const editMode = options.editMode || 'direct';
      const toolType = options.toolType || 'text';
      const fontSize = options.fontSize ?? 14;
      const strokeColor = options.strokeColor || '#2563eb';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.pdfEditorAnnotationSettings}
            </label>

            {/* Mode: Direct Text vs Annotator */}
            <div className="space-y-1.5">
              <label className="text-xs text-foreground font-medium">{ui.editorMode}</label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: 'direct', label: ui.directTextEdit },
                  { id: 'annotator', label: ui.vectorMarkupMode },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onChange('editMode', m.id)}
                    className={`py-2 px-2 rounded-lg border text-center font-medium transition-all ${
                      editMode === m.id
                        ? 'border-primary bg-primary/10 text-primary font-bold'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Active tool toolType */}
            <div className="space-y-1.5 pt-1">
              <label className="text-xs text-foreground font-medium">{ui.defaultAnnotationTool}</label>
              <div className="grid grid-cols-4 gap-1.5 text-xs">
                {[
                  { id: 'text', label: ui.text },
                  { id: 'draw', label: ui.pencil },
                  { id: 'highlight', label: ui.highlight },
                  { id: 'shapes', label: ui.shapes },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onChange('toolType', t.id)}
                    className={`py-1.5 rounded-lg border text-center font-medium transition-all ${
                      toolType === t.id
                        ? 'border-primary bg-primary/10 text-primary font-bold'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Font size & Color */}
            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.fontSize2}</label>
                <input
                  type="number"
                  min="9"
                  max="48"
                  value={fontSize}
                  onChange={(e) => onChange('fontSize', parseInt(e.target.value, 10) || 14)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.color}</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={strokeColor}
                    onChange={(e) => onChange('strokeColor', e.target.value)}
                    className="w-7 h-7 rounded border border-border cursor-pointer p-0.5"
                  />
                  <span className="font-mono text-muted-foreground text-[11px]">{strokeColor}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'sign-pdf': {
      const signType = options.signType || 'draw';
      const placement = options.placement || 'bottom-right';
      const pageSize = options.pageSize || 'last';
      const signerName = options.signerName || '';
      const signDate = options.signDate ?? true;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.electronicSignatureSettings}
            </label>

            {/* Signature Type */}
            <div className="space-y-1.5">
              <label className="text-xs text-foreground font-medium">{ui.signatureType}</label>
              <div className="grid grid-cols-4 gap-1.5 text-xs">
                {[
                  { id: 'draw', label: ui.draw },
                  { id: 'type', label: ui.type },
                  { id: 'stamp', label: ui.stamp },
                  { id: 'library', label: ui.library },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onChange('signType', s.id)}
                    className={`py-1.5 rounded-lg border text-center font-medium transition-all ${
                      signType === s.id
                        ? 'border-primary bg-primary/10 text-primary font-bold'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Placement preset */}
            <div className="space-y-1.5 pt-1">
              <label className="text-xs text-foreground font-medium">{ui.placementPreset}</label>
              <div className="grid grid-cols-3 gap-1.5 text-xs">
                {[
                  { id: 'bottom-right', label: ui.bottomRight },
                  { id: 'bottom-left', label: ui.bottomLeft },
                  { id: 'center', label: ui.center },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onChange('placement', p.id)}
                    className={`py-1.5 px-1 rounded-lg border text-center font-medium transition-all ${
                      placement === p.id
                        ? 'border-primary bg-primary/10 text-primary font-bold'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Target Page */}
            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.signPage}</label>
                <select
                  value={pageSize}
                  onChange={(e) => onChange('pageSize', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value="last">{ui.lastPage}</option>
                  <option value="first">{ui.firstPage}</option>
                  <option value="all">{ui.allPages2}</option>
                </select>
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.signerName}</label>
                <input
                  type="text"
                  value={signerName}
                  onChange={(e) => onChange('signerName', e.target.value)}
                  placeholder={ui.eGJohnDoe}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
            </div>

            {/* Append Date Stamp switch */}
            <label className="flex items-center justify-between p-2 rounded-lg border border-border/50 hover:bg-muted/40 cursor-pointer text-xs pt-1">
              <span>{ui.appendSigningDateStamp}</span>
              <input
                type="checkbox"
                checked={signDate}
                onChange={(e) => onChange('signDate', e.target.checked)}
                className="rounded text-primary accent-primary"
              />
            </label>
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
