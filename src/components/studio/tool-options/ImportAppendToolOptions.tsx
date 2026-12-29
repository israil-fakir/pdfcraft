'use client';

import React from 'react';
import {
  FileText,
  FileCode,
  Mail,
  BookOpen,
  Image,
  Palette,
} from 'lucide-react';
import { getStudioText } from '@/config/studio-text';

interface ImportAppendToolOptionsProps {
  toolId: string;
  options: Record<string, any>;
  onChange: (key: string, value: any) => void;
  locale?: string;
}

export function ImportAppendToolOptions({
  toolId,
  options,
  onChange,
  locale = 'en',
}: ImportAppendToolOptionsProps) {
  const validLocale = (locale as string) || 'en';
  const ui = getStudioText(validLocale).append;

  switch (toolId) {
    case 'markdown-to-pdf': {
      const pageSize = options.pageSize || 'a4';
      const theme = options.theme || 'github';
      const gfm = options.gfm ?? true;
      const syntaxHighlight = options.syntaxHighlight ?? true;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.markdownToPdfSettings}
            </label>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.pageSize}</label>
                <select
                  value={pageSize}
                  onChange={(e) => onChange('pageSize', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value="a4">A4 (210×297mm)</option>
                  <option value="letter">US Letter</option>
                </select>
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.theme}</label>
                <select
                  value={theme}
                  onChange={(e) => onChange('theme', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value="github">{ui.githubStyle}</option>
                  <option value="light">{ui.minimalLight}</option>
                  <option value="dark">{ui.midnightDark}</option>
                </select>
              </div>
            </div>
            <div className="space-y-2 pt-2 text-xs">
              <label className="flex items-center justify-between cursor-pointer">
                <span>{ui.gfmFlavor}</span>
                <input
                  type="checkbox"
                  checked={gfm}
                  onChange={(e) => onChange('gfm', e.target.checked)}
                  className="w-4 h-4 rounded text-primary"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>{ui.codeSyntaxHighlighting}</span>
                <input
                  type="checkbox"
                  checked={syntaxHighlight}
                  onChange={(e) => onChange('syntaxHighlight', e.target.checked)}
                  className="w-4 h-4 rounded text-primary"
                />
              </label>
            </div>
          </div>
        </div>
      );
    }

    case 'json-to-pdf': {
      const pageSize = options.pageSize || 'A4';
      const fontSize = options.fontSize ?? 11;
      const indentSpaces = options.indentSpaces ?? 2;
      const showLineNumbers = options.showLineNumbers ?? true;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.jsonToPdfSettings}
            </label>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.fontSize}</label>
                <input
                  type="number"
                  min="8"
                  max="18"
                  value={fontSize}
                  onChange={(e) => onChange('fontSize', parseInt(e.target.value) || 11)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.indentSpaces}</label>
                <select
                  value={indentSpaces}
                  onChange={(e) => onChange('indentSpaces', parseInt(e.target.value) || 2)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value={2}>{ui.n2Spaces}</option>
                  <option value={4}>{ui.n4Spaces}</option>
                </select>
              </div>
            </div>
            <div className="pt-2 flex items-center justify-between text-xs">
              <span>{ui.showLineNumbers}</span>
              <input
                type="checkbox"
                checked={showLineNumbers}
                onChange={(e) => onChange('showLineNumbers', e.target.checked)}
                className="w-4 h-4 rounded text-primary"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'txt-to-pdf': {
      const fontSize = options.fontSize ?? 12;
      const lineHeight = options.lineHeight ?? 1.5;
      const fontId = options.fontId || 'helvetica';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.textToPdfSettings}
            </label>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.fontSize}</label>
                <input
                  type="number"
                  min="9"
                  max="20"
                  value={fontSize}
                  onChange={(e) => onChange('fontSize', parseInt(e.target.value) || 12)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.lineHeight}</label>
                <select
                  value={lineHeight}
                  onChange={(e) => onChange('lineHeight', parseFloat(e.target.value) || 1.5)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value={1.2}>{ui.n12xCompact}</option>
                  <option value={1.5}>{ui.n15xNormal}</option>
                  <option value={1.8}>{ui.n18xRelaxed}</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'email-to-pdf': {
      const includeCcBcc = options.includeCcBcc ?? true;
      const includeAttachments = options.includeAttachments ?? true;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.emailToPdfSettings}
            </label>
            <div className="space-y-2 text-xs">
              <label className="flex items-center justify-between cursor-pointer">
                <span>{ui.includeCcBccHeaders}</span>
                <input
                  type="checkbox"
                  checked={includeCcBcc}
                  onChange={(e) => onChange('includeCcBcc', e.target.checked)}
                  className="w-4 h-4 rounded text-primary"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>{ui.listAttachmentsTable}</span>
                <input
                  type="checkbox"
                  checked={includeAttachments}
                  onChange={(e) => onChange('includeAttachments', e.target.checked)}
                  className="w-4 h-4 rounded text-primary"
                />
              </label>
            </div>
          </div>
        </div>
      );
    }

    case 'cbz-to-pdf': {
      const quality = options.quality ?? 0.85;
      const maintainAspectRatio = options.maintainAspectRatio ?? true;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.cbzToPdfSettings}
            </label>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span>{ui.imageQuality}</span>
                <span className="font-semibold text-primary">{Math.round(quality * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="1.0"
                step="0.05"
                value={quality}
                onChange={(e) => onChange('quality', parseFloat(e.target.value))}
                className="w-full accent-primary"
              />
            </div>
            <div className="pt-2 flex items-center justify-between text-xs">
              <span>{ui.maintainAspectRatio}</span>
              <input
                type="checkbox"
                checked={maintainAspectRatio}
                onChange={(e) => onChange('maintainAspectRatio', e.target.checked)}
                className="w-4 h-4 rounded text-primary"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'djvu-to-pdf': {
      const dpi = options.dpi ?? 150;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.djvuToPdfSettings}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{ui.dpi}</label>
              <select
                value={dpi}
                onChange={(e) => onChange('dpi', parseInt(e.target.value) || 150)}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-border bg-background"
              >
                <option value={150}>{ui.n150DpiBalanced}</option>
                <option value={300}>{ui.n300DpiSharp}</option>
              </select>
            </div>
          </div>
        </div>
      );
    }

    case 'psd-to-pdf': {
      const margin = options.margin ?? 36;
      const centerImage = options.centerImage ?? true;
      const scaleToFit = options.scaleToFit ?? true;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.psdToPdfSettings}
            </label>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span>{ui.margin}</span>
                <span className="font-semibold text-primary">{margin} pt</span>
              </div>
              <input
                type="range"
                min="0"
                max="72"
                value={margin}
                onChange={(e) => onChange('margin', parseInt(e.target.value) || 0)}
                className="w-full accent-primary"
              />
            </div>
            <div className="space-y-2 pt-2 text-xs">
              <label className="flex items-center justify-between cursor-pointer">
                <span>{ui.centerImage}</span>
                <input
                  type="checkbox"
                  checked={centerImage}
                  onChange={(e) => onChange('centerImage', e.target.checked)}
                  className="w-4 h-4 rounded text-primary"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>{ui.scaleToFit}</span>
                <input
                  type="checkbox"
                  checked={scaleToFit}
                  onChange={(e) => onChange('scaleToFit', e.target.checked)}
                  className="w-4 h-4 rounded text-primary"
                />
              </label>
            </div>
          </div>
        </div>
      );
    }

    case 'add-attachments': {
      const attachmentLevel = options.attachmentLevel || 'document';
      const targetPage = options.targetPage ?? 1;
      const description = options.description || '';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.addAttachmentsSettings}
            </label>
            <div className="space-y-2 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.attachmentLevel}</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'document', label: ui.documentLevel },
                    { id: 'page', label: ui.pageLevel },
                  ].map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => onChange('attachmentLevel', l.id)}
                      className={`py-1.5 px-2 rounded-lg border text-center font-medium transition-all ${
                        attachmentLevel === l.id
                          ? 'border-primary bg-primary/10 text-primary font-bold'
                          : 'border-border text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              {attachmentLevel === 'page' && (
                <div>
                  <label className="text-muted-foreground block mb-1">{ui.targetPageNumber}</label>
                  <input
                    type="number"
                    min="1"
                    value={targetPage}
                    onChange={(e) => onChange('targetPage', parseInt(e.target.value, 10) || 1)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                  />
                </div>
              )}

              <div>
                <label className="text-muted-foreground block mb-1">{ui.descriptionOptional}</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => onChange('description', e.target.value)}
                  placeholder={ui.eGSupportingDocumentsRawSpreadsheet}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'edit-attachments': {
      const action = options.action || 'view-delete';
      const removeAll = options.removeAll ?? false;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.manageAttachmentsSettings}
            </label>
            <div className="space-y-2 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.actionType}</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'view-delete', label: ui.viewDelete },
                    { id: 'purge-all', label: ui.purgeAll },
                  ].map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => {
                        onChange('action', a.id);
                        if (a.id === 'purge-all') onChange('removeAll', true);
                      }}
                      className={`py-1.5 px-2 rounded-lg border text-center font-medium transition-all ${
                        action === a.id
                          ? 'border-primary bg-primary/10 text-primary font-bold'
                          : 'border-border text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>

              {action === 'view-delete' && (
                <label className="flex items-center justify-between p-2 rounded-lg border border-border/50 hover:bg-muted/40 cursor-pointer pt-1">
                  <span>{ui.purgeAllEmbeddedAttachments}</span>
                  <input
                    type="checkbox"
                    checked={removeAll}
                    onChange={(e) => onChange('removeAll', e.target.checked)}
                    className="rounded text-primary accent-primary"
                  />
                </label>
              )}
            </div>
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
