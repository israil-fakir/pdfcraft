'use client';

import React from 'react';
import {
  FileText,
  FileCode,
  Image,
  Layers,
  BookOpen,
  Presentation,
  Table,
  Archive,
  Receipt,
  FileDown,
} from 'lucide-react';
import { getDefaultOcrLanguages } from '@/lib/pdf/processors/ocr';
import { getStudioText } from '@/config/studio-text';

interface ExportToolOptionsProps {
  toolId: string;
  options: Record<string, any>;
  onChange: (key: string, value: any) => void;
  totalPages?: number;
  locale?: string;
}

export function ExportToolOptions({
  toolId,
  options,
  onChange,
  totalPages = 1,
  locale = 'en',
}: ExportToolOptionsProps) {
  const validLocale = (locale as string) || 'en';
  const ui = getStudioText(validLocale).exportTools;
  const isJa = validLocale.toLowerCase().startsWith('ja');

  switch (toolId) {
    case 'pdf-to-markdown': {
      const includePageNumbers = options.includePageNumbers ?? false;
      const preserveLineBreaks = options.preserveLineBreaks ?? true;
      const pageRange = options.pageRange || '';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.markdownExportOptions}
            </label>
            <div className="space-y-2 text-xs">
              <label className="flex items-center justify-between cursor-pointer">
                <span>{ui.includePageNumberHeaders}</span>
                <input
                  type="checkbox"
                  checked={includePageNumbers}
                  onChange={(e) => onChange('includePageNumbers', e.target.checked)}
                  className="w-4 h-4 rounded text-primary"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>{ui.preservePhysicalLineBreaks}</span>
                <input
                  type="checkbox"
                  checked={preserveLineBreaks}
                  onChange={(e) => onChange('preserveLineBreaks', e.target.checked)}
                  className="w-4 h-4 rounded text-primary"
                />
              </label>
            </div>
            <div className="space-y-1.5 pt-2">
              <label className="text-xs text-muted-foreground">{ui.pageRange}</label>
              <input
                type="text"
                value={pageRange}
                onChange={(e) => onChange('pageRange', e.target.value)}
                placeholder={ui.eG158}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-border bg-background"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-to-json': {
      const includeText = options.includeText ?? true;
      const includeMetadata = options.includeMetadata ?? true;
      const includePageInfo = options.includePageInfo ?? true;
      const includeOutline = options.includeOutline ?? true;
      const prettyPrint = options.prettyPrint ?? true;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.jsonExportFields}
            </label>
            <div className="space-y-2 text-xs">
              {[
                { key: 'includeText', label: ui.fullPageTextBlocks, val: includeText },
                { key: 'includeMetadata', label: ui.documentMetadata, val: includeMetadata },
                { key: 'includePageInfo', label: ui.pageDimensionsLayout, val: includePageInfo },
                { key: 'includeOutline', label: ui.outlineBookmarkTree, val: includeOutline },
                { key: 'prettyPrint', label: ui.prettyPrintIndented, val: prettyPrint },
              ].map((item) => (
                <label key={item.key} className="flex items-center justify-between p-1.5 rounded hover:bg-muted/40 cursor-pointer">
                  <span>{item.label}</span>
                  <input
                    type="checkbox"
                    checked={item.val}
                    onChange={(e) => onChange(item.key, e.target.checked)}
                    className="w-4 h-4 rounded text-primary"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-to-tiff': {
      const colorMode = options.colorMode || 'color';
      const compression = options.compression || 'packbits';
      const dpi = options.dpi ?? 150;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.tiffExportSettings}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{ui.colorMode}</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'color', label: ui.rgbColor },
                  { id: 'grayscale', label: ui.grayscale },
                  { id: 'mono', label: ui.monochrome },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onChange('colorMode', c.id)}
                    className={`py-1.5 px-2 text-xs rounded-lg border text-center ${
                      colorMode === c.id
                        ? 'border-primary bg-primary/10 text-primary font-medium'
                        : 'border-border/60 hover:bg-muted/50'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs pt-2">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.compression}</label>
                <select
                  value={compression}
                  onChange={(e) => onChange('compression', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value="packbits">{ui.packbitsCompatible}</option>
                  <option value="lzw">{ui.lzwLossless}</option>
                  <option value="none">{ui.noCompressionRaw}</option>
                </select>
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.resolution}</label>
                <select
                  value={dpi}
                  onChange={(e) => onChange('dpi', parseInt(e.target.value) || 150)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value={96}>{ui.n96DpiScreen}</option>
                  <option value={150}>{ui.n150DpiNormal}</option>
                  <option value={300}>{ui.n300DpiHighRes}</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-to-svg': {
      const scale = options.scale ?? 2;
      const pageRange = options.pageRange || '';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.vectorSvgOptions}
            </label>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span>{ui.scaleFactor}</span>
                <span className="font-semibold text-primary">{scale}x</span>
              </div>
              <input
                type="range"
                min="1"
                max="3"
                step="0.5"
                value={scale}
                onChange={(e) => onChange('scale', parseFloat(e.target.value))}
                className="w-full accent-primary"
              />
            </div>
            <div className="space-y-1.5 pt-2">
              <label className="text-xs text-muted-foreground">{ui.pageRange2}</label>
              <input
                type="text"
                value={pageRange}
                onChange={(e) => onChange('pageRange', e.target.value)}
                placeholder="1-5"
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-border bg-background"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-to-cbz': {
      const title = options.title || '';
      const series = options.series || '';
      const format = options.format || 'jpg';
      const quality = options.quality ?? 0.85;
      const manga = options.manga || 'No';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.cbzComicArchive}
            </label>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.title}</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => onChange('title', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.series}</label>
                <input
                  type="text"
                  value={series}
                  onChange={(e) => onChange('series', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.imageFormat}</label>
                <select
                  value={format}
                  onChange={(e) => onChange('format', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value="jpg">{ui.jpgStandard}</option>
                  <option value="webp">{ui.webpCompact}</option>
                  <option value="png">{ui.pngLossless}</option>
                </select>
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.mangaReadingFlow}</label>
                <select
                  value={manga}
                  onChange={(e) => onChange('manga', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value="No">{ui.leftToRight}</option>
                  <option value="Yes">{ui.rightToLeftManga}</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-to-pptx': {
      const dpi = options.dpi ?? 150;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.pptxConversionSettings}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{ui.slideResolutionDpi}</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 96, label: '96 DPI', desc: ui.compact },
                  { id: 150, label: '150 DPI', desc: ui.standard },
                  { id: 300, label: '300 DPI', desc: ui.ultraHd },
                ].map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => onChange('dpi', d.id)}
                    className={`flex flex-col items-center py-2 px-1 text-xs rounded-lg border ${
                      dpi === d.id
                        ? 'border-primary bg-primary/10 text-primary font-medium'
                        : 'border-border/60 hover:bg-muted/50'
                    }`}
                  >
                    <span>{d.label}</span>
                    <span className="text-[10px] text-muted-foreground">{d.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'extract-images': {
      const minWidth = options.minWidth ?? 100;
      const minHeight = options.minHeight ?? 100;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.imageExtractionFilter}
            </label>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.minWidthPx}</label>
                <input
                  type="number"
                  min="0"
                  max="1000"
                  value={minWidth}
                  onChange={(e) => onChange('minWidth', parseInt(e.target.value) || 0)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.minHeightPx}</label>
                <input
                  type="number"
                  min="0"
                  max="1000"
                  value={minHeight}
                  onChange={(e) => onChange('minHeight', parseInt(e.target.value) || 0)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
            </div>
            <p className="text-[11px] text-muted-foreground">
              {ui.filtersOutTinyIconsAndDecorative}
            </p>
          </div>
        </div>
      );
    }

    case 'extract-tables': {
      const format = options.format || 'xlsx';
      const minColumns = options.minColumns ?? 2;
      const minRows = options.minRows ?? 2;
      const includePageNumbers = options.includePageNumbers ?? true;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.tableExtractionSettings}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{ui.exportFormat}</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'xlsx', label: ui.excelXlsx },
                  { id: 'csv', label: ui.standardCsv },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onChange('format', f.id)}
                    className={`py-1.5 px-2 text-xs rounded-lg border text-center ${
                      format === f.id
                        ? 'border-primary bg-primary/10 text-primary font-medium'
                        : 'border-border/60 hover:bg-muted/50'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.minColumns}</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={minColumns}
                  onChange={(e) => onChange('minColumns', parseInt(e.target.value) || 2)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.minRows}</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={minRows}
                  onChange={(e) => onChange('minRows', parseInt(e.target.value) || 2)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'annotation-exporter': {
      const format = options.format || 'markdown';
      const incHighlights = options.incHighlights ?? true;
      const incNotes = options.incNotes ?? true;
      const incUnderlines = options.incUnderlines ?? true;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.annotationExporter}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{ui.reportFormat}</label>
              <div className="grid grid-cols-3 gap-2">
                {['markdown', 'json', 'txt'].map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => onChange('format', fmt)}
                    className={`py-1 px-2 text-xs rounded-lg border text-center uppercase ${
                      format === fmt
                        ? 'border-primary bg-primary/10 text-primary font-medium'
                        : 'border-border/60 hover:bg-muted/50'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2 pt-2 text-xs">
              <label className="flex items-center justify-between cursor-pointer">
                <span>{ui.includeHighlights}</span>
                <input
                  type="checkbox"
                  checked={incHighlights}
                  onChange={(e) => onChange('incHighlights', e.target.checked)}
                  className="w-4 h-4 rounded text-primary"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>{ui.includeStickyNotes}</span>
                <input
                  type="checkbox"
                  checked={incNotes}
                  onChange={(e) => onChange('incNotes', e.target.checked)}
                  className="w-4 h-4 rounded text-primary"
                />
              </label>
            </div>
          </div>
        </div>
      );
    }

    case 'global-invoice-parser': {
      const targetCurrency = options.targetCurrency || 'USD';
      const customRate = options.customRate ?? 1.0;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.invoiceParser}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{ui.targetCurrency}</label>
              <select
                value={targetCurrency}
                onChange={(e) => onChange('targetCurrency', e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-border bg-background"
              >
                <option value="CNY">{ui.chineseYuanCny}</option>
                <option value="USD">{ui.usDollarUsd}</option>
                <option value="EUR">{ui.euroEur}</option>
                <option value="GBP">{ui.britishPoundGbp}</option>
                <option value="JPY">{ui.japaneseYenJpy}</option>
              </select>
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-to-slide': {
      const themeColor = options.themeColor || '#6366f1';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.webSlideShowPresentation}
            </label>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">{ui.themeAccentColor}</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={themeColor}
                  onChange={(e) => onChange('themeColor', e.target.value)}
                  className="w-7 h-7 rounded border border-border cursor-pointer p-0.5"
                />
                <span className="font-mono text-muted-foreground">{themeColor}</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-to-zip': {
      const compressionLevel = options.compressionLevel ?? 6;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.zipCompression}
            </label>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span>{ui.compressionLevel}</span>
                <span className="font-semibold text-primary">{compressionLevel}</span>
              </div>
              <input
                type="range"
                min="1"
                max="9"
                value={compressionLevel}
                onChange={(e) => onChange('compressionLevel', parseInt(e.target.value) || 6)}
                className="w-full accent-primary"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'ocr-pdf': {
      const language = options.language || getDefaultOcrLanguages(validLocale).join('+');
      const outputFormat = options.outputFormat || 'searchable-pdf';
      const pageScope = options.pageScope || 'all';
      const customPages = options.customPages || '';
      const deskew = options.deskew ?? true;
      const preserveLayout = options.preserveLayout ?? true;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.ocrOpticalCharacterRecognition}
            </label>

            {/* OCR Language */}
            <div className="space-y-1.5">
              <label className="text-xs text-foreground font-medium">{ui.primaryLanguage}</label>
              <select
                value={language}
                onChange={(e) => onChange('language', e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-border bg-background"
              >
                <option value="chi_sim+eng">{ui.simplifiedChineseEnglish}</option>
                <option value="eng">{isJa ? '英語のみ' : ui.englishOnly}</option>
                <option value="chi_tra+eng">{ui.traditionalChineseEnglish}</option>
                <option value="jpn+eng">{isJa ? '日本語（横書き）＋英語' : ui.japaneseHorizontalEnglish}</option>
                <option value="jpn_vert">{isJa ? '日本語（縦書き）' : ui.japaneseVertical}</option>
                <option value="jpn+jpn_vert">{isJa ? '日本語（横書き・縦書き混在）' : ui.japaneseHorizontalVertical}</option>
                <option value="kor+eng">{ui.koreanEnglish}</option>
                <option value="fra">{ui.french}</option>
                <option value="deu">{ui.german}</option>
                <option value="spa">{ui.spanish}</option>
                <option value="por">{ui.portuguese}</option>
                <option value="ara">{ui.arabic}</option>
              </select>
            </div>

            {/* Output format */}
            <div className="space-y-1.5 pt-1">
              <label className="text-xs text-foreground font-medium">{ui.outputFormat}</label>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {[
                  { id: 'searchable-pdf', label: ui.searchablePdf },
                  { id: 'text', label: ui.plainTextTxt },
                  { id: 'docx', label: ui.wordDocx },
                  { id: 'json', label: ui.jsonData },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onChange('outputFormat', f.id)}
                    className={`py-1.5 px-2 rounded-lg border text-center font-medium transition-all ${
                      outputFormat === f.id
                        ? 'border-primary bg-primary/10 text-primary font-bold'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Page scope */}
            <div className="space-y-1.5 pt-1">
              <label className="text-xs text-foreground font-medium">{ui.pageRange3}</label>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {[
                  { id: 'all', label: ui.allPages },
                  { id: 'custom', label: ui.customRange },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onChange('pageScope', s.id)}
                    className={`py-1.5 px-2 rounded-lg border text-center font-medium transition-all ${
                      pageScope === s.id
                        ? 'border-primary bg-primary/10 text-primary font-bold'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              {pageScope === 'custom' && (
                <div className="pt-1">
                  <input
                    type="text"
                    value={customPages}
                    onChange={(e) => onChange('customPages', e.target.value)}
                    placeholder={ui.eG1582}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-border bg-background"
                  />
                </div>
              )}
            </div>

            {/* Enhancements */}
            <div className="space-y-2 text-xs pt-1">
              <label className="flex items-center justify-between p-2 rounded-lg border border-border/50 hover:bg-muted/40 cursor-pointer">
                <span>{ui.autoDeskewDenoise}</span>
                <input
                  type="checkbox"
                  checked={deskew}
                  onChange={(e) => onChange('deskew', e.target.checked)}
                  className="rounded text-primary accent-primary"
                />
              </label>
              <label className="flex items-center justify-between p-2 rounded-lg border border-border/50 hover:bg-muted/40 cursor-pointer">
                <span>{ui.preserveMultiColumnLayout}</span>
                <input
                  type="checkbox"
                  checked={preserveLayout}
                  onChange={(e) => onChange('preserveLayout', e.target.checked)}
                  className="rounded text-primary accent-primary"
                />
              </label>
            </div>
          </div>
        </div>
      );
    }

    case 'extract-attachments': {
      const scope = options.scope || 'all';
      const format = options.format || 'zip';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.extractAttachmentsSettings}
            </label>
            <div className="space-y-2 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.extractionScope}</label>
                <select
                  value={scope}
                  onChange={(e) => onChange('scope', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value="all">{ui.allEmbeddedAttachments}</option>
                  <option value="doc-only">{ui.documentLevelFiles}</option>
                  <option value="annot-only">{ui.pageAnnotationAttachments}</option>
                </select>
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.exportFormat2}</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'zip', label: ui.zipArchiveZip },
                    { id: 'manifest', label: ui.manifestJson },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => onChange('format', f.id)}
                      className={`py-1.5 px-2 rounded-lg border text-center font-medium transition-all ${
                        format === f.id
                          ? 'border-primary bg-primary/10 text-primary font-bold'
                          : 'border-border text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'view-metadata': {
      const exportFormat = options.exportFormat || 'json';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.documentMetadataProperties}
            </label>
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-lg bg-muted/40 border border-border/50 space-y-1.5 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{ui.pages}</span>
                  <span className="font-semibold text-foreground">{totalPages} {ui.pages2}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{ui.encryption}</span>
                  <span className="font-semibold text-foreground">{ui.noneNormal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{ui.fastWebView}</span>
                  <span className="font-semibold text-foreground">{ui.supported}</span>
                </div>
              </div>

              <div>
                <label className="text-muted-foreground block mb-1">{ui.exportReportFormat}</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'json', label: 'JSON' },
                    { id: 'txt', label: ui.plainText },
                  ].map((ef) => (
                    <button
                      key={ef.id}
                      type="button"
                      onClick={() => onChange('exportFormat', ef.id)}
                      className={`py-1.5 px-2 rounded-lg border text-center font-medium transition-all ${
                        exportFormat === ef.id
                          ? 'border-primary bg-primary/10 text-primary font-bold'
                          : 'border-border text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      {ef.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
