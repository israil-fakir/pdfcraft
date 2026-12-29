'use client';

import React from 'react';
import {
  Scissors,
  Split,
  Layers,
  Grid,
  BookOpen,
  Image,
  CreditCard,
  Columns,
  BookMarked,
  Maximize2,
  FileSpreadsheet,
  Bookmark as BookmarkIcon,
  ListOrdered,
  FileText,
  Palette,
  Info,
} from 'lucide-react';
import { formatStudioText, getStudioText } from '@/config/studio-text';

interface OrganizeToolOptionsProps {
  toolId: string;
  options: Record<string, any>;
  onChange: (key: string, value: any) => void;
  totalPages?: number;
  locale?: string;
}

export function OrganizeToolOptions({
  toolId,
  options,
  onChange,
  totalPages = 1,
  locale = 'en',
}: OrganizeToolOptionsProps) {
  const validLocale = (locale as string) || 'en';
  const ui = getStudioText(validLocale).organize;

  switch (toolId) {
    case 'split-pdf': {
      const splitMode = options.splitMode || 'ranges';
      const rangeInput = options.rangeInput || '';
      const splitCount = options.splitCount || 2;
      const evenOddMode = options.evenOddMode || 'both';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.splitMode}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'ranges', label: ui.customRanges, desc: ui.eG1358 },
                { id: 'everyN', label: ui.everyNPages, desc: ui.evenSplit },
                { id: 'all', label: ui.allSinglePages, desc: ui.eachPageSeparate },
                { id: 'evenOdd', label: ui.evenOdd, desc: ui.oddEven },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onChange('splitMode', m.id)}
                  className={`flex flex-col items-start p-2.5 rounded-lg border text-left text-xs transition-colors ${
                    splitMode === m.id
                      ? 'border-primary bg-primary/10 text-primary font-medium'
                      : 'border-border/60 hover:bg-muted/50 text-foreground'
                  }`}
                >
                  <span className="font-semibold">{m.label}</span>
                  <span className="text-[10px] text-muted-foreground">{m.desc}</span>
                </button>
              ))}
            </div>

            {splitMode === 'ranges' && (
              <div className="space-y-1.5 pt-2">
                <label className="text-xs font-medium text-foreground">
                  {ui.pageRangeExpression}
                </label>
                <input
                  type="text"
                  value={rangeInput}
                  onChange={(e) => onChange('rangeInput', e.target.value)}
                  placeholder={ui.eG1357}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
                <p className="text-[11px] text-muted-foreground">
                  {formatStudioText(ui.totalCountPagesSeparateWithCommas, { count: totalPages })}
                </p>
              </div>
            )}

            {splitMode === 'everyN' && (
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-foreground">{ui.pagesPerChunk}</span>
                  <span className="font-semibold text-primary">{splitCount} {ui.pages}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max={Math.max(10, totalPages)}
                  value={splitCount}
                  onChange={(e) => onChange('splitCount', parseInt(e.target.value) || 1)}
                  className="w-full accent-primary"
                />
              </div>
            )}

            {splitMode === 'evenOdd' && (
              <div className="space-y-1.5 pt-2">
                <label className="text-xs font-medium text-foreground">{ui.outputTarget}</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'both', label: ui.both },
                    { id: 'odd', label: ui.oddOnly },
                    { id: 'even', label: ui.evenOnly },
                  ].map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => onChange('evenOddMode', o.id)}
                      className={`py-1.5 px-2 text-xs rounded-lg border text-center ${
                        evenOddMode === o.id
                          ? 'border-primary bg-primary/10 text-primary font-medium'
                          : 'border-border/60 hover:bg-muted/50'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    case 'divide-pages': {
      const splitDirection = options.splitDirection || 'vertical';
      const splitRatio = options.splitRatio ?? 0.5;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.divideDirectionRatio}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChange('splitDirection', 'vertical')}
                className={`py-2 px-3 text-xs rounded-lg border text-center font-medium ${
                  splitDirection === 'vertical'
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border/60 hover:bg-muted/50'
                }`}
              >
                {ui.verticalLeftRight}
              </button>
              <button
                type="button"
                onClick={() => onChange('splitDirection', 'horizontal')}
                className={`py-2 px-3 text-xs rounded-lg border text-center font-medium ${
                  splitDirection === 'horizontal'
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border/60 hover:bg-muted/50'
                }`}
              >
                {ui.horizontalTopBottom}
              </button>
            </div>
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs">
                <span>{ui.splitRatio}</span>
                <span className="font-semibold text-primary">{Math.round(splitRatio * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.9"
                step="0.05"
                value={splitRatio}
                onChange={(e) => onChange('splitRatio', parseFloat(e.target.value))}
                className="w-full accent-primary"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'combine-single-page': {
      const direction = options.direction || 'vertical';
      const spacing = options.spacing ?? 10;
      const backgroundColor = options.backgroundColor || '#ffffff';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.combineDirection}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChange('direction', 'vertical')}
                className={`py-2 px-3 text-xs rounded-lg border text-center font-medium ${
                  direction === 'vertical'
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border/60 hover:bg-muted/50'
                }`}
              >
                {ui.verticalStack}
              </button>
              <button
                type="button"
                onClick={() => onChange('direction', 'horizontal')}
                className={`py-2 px-3 text-xs rounded-lg border text-center font-medium ${
                  direction === 'horizontal'
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border/60 hover:bg-muted/50'
                }`}
              >
                {ui.horizontalStrip}
              </button>
            </div>
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs">
                <span>{ui.pageSpacing}</span>
                <span className="font-semibold text-primary">{spacing} pt</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={spacing}
                onChange={(e) => onChange('spacing', parseInt(e.target.value) || 0)}
                className="w-full accent-primary"
              />
            </div>
            <div className="flex items-center justify-between pt-2 text-xs">
              <span>{ui.backgroundColor}</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={backgroundColor}
                  onChange={(e) => onChange('backgroundColor', e.target.value)}
                  className="w-7 h-7 rounded border border-border cursor-pointer p-0.5"
                />
                <span className="font-mono text-muted-foreground">{backgroundColor}</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'grid-combine': {
      const rows = options.rows ?? 2;
      const cols = options.cols ?? 2;
      const margin = options.margin ?? 20;
      const spacing = options.spacing ?? 10;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.gridDimensions}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-muted-foreground block mb-1">{ui.rows}</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={rows}
                  onChange={(e) => onChange('rows', parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground block mb-1">{ui.cols}</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={cols}
                  onChange={(e) => onChange('cols', parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-border bg-background"
                />
              </div>
            </div>
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs">
                <span>{ui.pageMargin}</span>
                <span className="font-semibold text-primary">{margin} pt</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={margin}
                onChange={(e) => onChange('margin', parseInt(e.target.value) || 0)}
                className="w-full accent-primary"
              />
            </div>
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs">
                <span>{ui.gridSpacing}</span>
                <span className="font-semibold text-primary">{spacing} pt</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={spacing}
                onChange={(e) => onChange('spacing', parseInt(e.target.value) || 0)}
                className="w-full accent-primary"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-booklet': {
      const gridMode = options.gridMode || '1x2';
      const paperSize = options.paperSize || 'a4';
      const orientation = options.orientation || 'landscape';
      const rotation = options.rotation || 'none';
      const padding = options.padding ?? 20;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.bookletLayout}
            </label>
            <div className="space-y-2">
              <label className="text-xs text-muted-foreground block">{ui.gridMode}</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: '1x2', label: ui.n1x2SaddleStitch },
                  { id: '2x2', label: ui.n2x2MiniFolio },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onChange('gridMode', m.id)}
                    className={`py-2 px-2 text-xs rounded-lg border text-center ${
                      gridMode === m.id
                        ? 'border-primary bg-primary/10 text-primary font-medium'
                        : 'border-border/60 hover:bg-muted/50'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div>
                <label className="text-xs text-muted-foreground block mb-1">{ui.paperSize}</label>
                <select
                  value={paperSize}
                  onChange={(e) => onChange('paperSize', e.target.value)}
                  className="w-full px-2 py-1.5 text-xs rounded-lg border border-border bg-background"
                >
                  <option value="a4">A4 (210×297mm)</option>
                  <option value="letter">US Letter</option>
                  <option value="a3">A3</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground block mb-1">{ui.orientation}</label>
                <select
                  value={orientation}
                  onChange={(e) => onChange('orientation', e.target.value)}
                  className="w-full px-2 py-1.5 text-xs rounded-lg border border-border bg-background"
                >
                  <option value="landscape">{ui.landscape}</option>
                  <option value="portrait">{ui.portrait}</option>
                </select>
              </div>
            </div>
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs">
                <span>{ui.gutterPadding}</span>
                <span className="font-semibold text-primary">{padding} pt</span>
              </div>
              <input
                type="range"
                min="0"
                max="60"
                value={padding}
                onChange={(e) => onChange('padding', parseInt(e.target.value) || 0)}
                className="w-full accent-primary"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'photo-tiling-prepress': {
      const photoSpec = options.photoSpec || '1-inch';
      const paperSize = options.paperSize || '6-inch';
      const gapPt = options.gapPt ?? 8;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.photoPrepressTiling}
            </label>
            <div className="space-y-2">
              <label className="text-xs text-muted-foreground">{ui.photoSpec}</label>
              <select
                value={photoSpec}
                onChange={(e) => onChange('photoSpec', e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-border bg-background"
              >
                <option value="1-inch">{ui.n1Inch2535mm}</option>
                <option value="2-inch">{ui.n2Inch3549mm}</option>
                <option value="passport">{ui.passport3348mm}</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs text-muted-foreground">{ui.photoPaper}</label>
              <select
                value={paperSize}
                onChange={(e) => onChange('paperSize', e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-border bg-background"
              >
                <option value="6-inch">{ui.n6InchPaper}</option>
                <option value="a4">{ui.a4PhotoPaper}</option>
              </select>
            </div>
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs">
                <span>{ui.cuttingGap}</span>
                <span className="font-semibold text-primary">{gapPt} pt</span>
              </div>
              <input
                type="range"
                min="2"
                max="24"
                value={gapPt}
                onChange={(e) => onChange('gapPt', parseInt(e.target.value) || 8)}
                className="w-full accent-primary"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-lossless-slicer': {
      const pageNumber = options.pageNumber || 1;
      const sliceX = options.sliceX ?? 0.1;
      const sliceY = options.sliceY ?? 0.1;
      const sliceWidth = options.sliceWidth ?? 0.8;
      const sliceHeight = options.sliceHeight ?? 0.8;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.losslessSlicerArea}
            </label>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.sliceX}</label>
                <input
                  type="number"
                  step="0.05"
                  min="0"
                  max="0.9"
                  value={sliceX}
                  onChange={(e) => onChange('sliceX', parseFloat(e.target.value) || 0)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.sliceY}</label>
                <input
                  type="number"
                  step="0.05"
                  min="0"
                  max="0.9"
                  value={sliceY}
                  onChange={(e) => onChange('sliceY', parseFloat(e.target.value) || 0)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.sliceWidth}</label>
                <input
                  type="number"
                  step="0.05"
                  min="0.1"
                  max="1"
                  value={sliceWidth}
                  onChange={(e) => onChange('sliceWidth', parseFloat(e.target.value) || 0.8)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.sliceHeight}</label>
                <input
                  type="number"
                  step="0.05"
                  min="0.1"
                  max="1"
                  value={sliceHeight}
                  onChange={(e) => onChange('sliceHeight', parseFloat(e.target.value) || 0.8)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'passport-id-composer': {
      const watermark = options.watermark || ui.forOfficialUseOnly;
      const layout = options.layout || 'single-page';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.idComposerOptions}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-foreground font-medium">{ui.watermarkText}</label>
              <input
                type="text"
                value={watermark}
                onChange={(e) => onChange('watermark', e.target.value)}
                placeholder={ui.eGForCopyOnly}
                className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-background"
              />
            </div>
            <div className="space-y-1.5 pt-1">
              <label className="text-xs text-muted-foreground">{ui.layoutMode}</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onChange('layout', 'single-page')}
                  className={`py-1.5 px-2 text-xs rounded-lg border text-center ${
                    layout === 'single-page'
                      ? 'border-primary bg-primary/10 text-primary font-medium'
                      : 'border-border/60 hover:bg-muted/50'
                  }`}
                >
                  {ui.frontBack1Page}
                </button>
                <button
                  type="button"
                  onClick={() => onChange('layout', 'two-cards')}
                  className={`py-1.5 px-2 text-xs rounded-lg border text-center ${
                    layout === 'two-cards'
                      ? 'border-primary bg-primary/10 text-primary font-medium'
                      : 'border-border/60 hover:bg-muted/50'
                  }`}
                >
                  {ui.multiCardsGrid}
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-two-column-reflower': {
      const middleGapRatio = options.middleGapRatio ?? 0.5;
      const horizontalReading = options.horizontalReading ?? false;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.twoColumnReflow}
            </label>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span>{ui.middleGapRatio}</span>
                <span className="font-semibold text-primary">{Math.round(middleGapRatio * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="0.8"
                step="0.05"
                value={middleGapRatio}
                onChange={(e) => onChange('middleGapRatio', parseFloat(e.target.value))}
                className="w-full accent-primary"
              />
            </div>
            <div className="pt-2 flex items-center justify-between text-xs">
              <span>{ui.horizontalReadingFlow}</span>
              <input
                type="checkbox"
                checked={horizontalReading}
                onChange={(e) => onChange('horizontalReading', e.target.checked)}
                className="w-4 h-4 rounded text-primary focus:ring-primary"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-spine-bookbinder': {
      const pageCount = options.pageCount ?? totalPages;
      const paperGsm = options.paperGsm ?? 80;
      const bookTitle = options.bookTitle || 'PDFCraft Book';

      // Spine thickness approximate calculation (mm)
      const spineThicknessMm = ((pageCount / 2) * (paperGsm === 70 ? 0.09 : paperGsm === 80 ? 0.1 : paperGsm === 100 ? 0.12 : 0.15)).toFixed(1);

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.spineBookbinder}
            </label>
            <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 flex justify-between items-center text-xs">
              <span className="font-medium text-primary">{ui.estimatedSpineWidth}:</span>
              <span className="font-mono text-base font-bold text-primary">{spineThicknessMm} mm</span>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-foreground font-medium">{ui.bookTitle}</label>
              <input
                type="text"
                value={bookTitle}
                onChange={(e) => onChange('bookTitle', e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-background"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.pageCount}</label>
                <input
                  type="number"
                  min="4"
                  value={pageCount}
                  onChange={(e) => onChange('pageCount', parseInt(e.target.value) || 4)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.paperGsm}</label>
                <select
                  value={paperGsm}
                  onChange={(e) => onChange('paperGsm', parseInt(e.target.value) || 80)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value={70}>{ui.n70GsmWoodfree}</option>
                  <option value={80}>{ui.n80GsmStandard}</option>
                  <option value={100}>{ui.n100GsmHeavyweight}</option>
                  <option value={120}>{ui.n120GsmCoated}</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-page-resizer-uniform': {
      const targetSize = options.targetSize || 'A4';
      const scaleMode = options.scaleMode || 'fit';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.uniformPageResizer}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{ui.targetSize}</label>
              <select
                value={targetSize}
                onChange={(e) => onChange('targetSize', e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-border bg-background"
              >
                <option value="A4">A4 (210×297mm)</option>
                <option value="Letter">US Letter (8.5×11in)</option>
                <option value="A3">A3 (297×420mm)</option>
                <option value="A5">A5 (148×210mm)</option>
              </select>
            </div>
            <div className="space-y-1.5 pt-1">
              <label className="text-xs text-muted-foreground">{ui.scaleMode}</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'fit', label: ui.fitPreserve },
                  { id: 'fill', label: ui.fill },
                  { id: 'stretch', label: ui.stretch },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onChange('scaleMode', s.id)}
                    className={`py-1.5 px-2 text-xs rounded-lg border text-center ${
                      scaleMode === s.id
                        ? 'border-primary bg-primary/10 text-primary font-medium'
                        : 'border-border/60 hover:bg-muted/50'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-scratchpad-canvas': {
      const padPosition = options.padPosition || 'right';
      const padSize = options.padSize ?? 200;
      const gridType = options.gridType || 'grid';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.scratchpadExtension}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{ui.position}</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'right', label: ui.right },
                  { id: 'left', label: ui.left },
                  { id: 'bottom', label: ui.bottom },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onChange('padPosition', p.id)}
                    className={`py-1.5 px-2 text-xs rounded-lg border text-center ${
                      padPosition === p.id
                        ? 'border-primary bg-primary/10 text-primary font-medium'
                        : 'border-border/60 hover:bg-muted/50'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1.5 pt-2">
              <label className="text-xs text-muted-foreground">{ui.gridType}</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'grid', label: ui.squareGrid },
                  { id: 'dots', label: ui.dotMatrix },
                  { id: 'lines', label: ui.ruledLines },
                  { id: 'blank', label: ui.blank },
                ].map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => onChange('gridType', g.id)}
                    className={`py-1.5 px-2 text-xs rounded-lg border text-center ${
                      gridType === g.id
                        ? 'border-primary bg-primary/10 text-primary font-medium'
                        : 'border-border/60 hover:bg-muted/50'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs">
                <span>{ui.padWidthPt}</span>
                <span className="font-semibold text-primary">{padSize} pt</span>
              </div>
              <input
                type="range"
                min="100"
                max="400"
                value={padSize}
                onChange={(e) => onChange('padSize', parseInt(e.target.value) || 200)}
                className="w-full accent-primary"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'table-of-contents': {
      const title = options.title || ui.tableOfContents;
      const fontSize = options.fontSize ?? 12;
      const fontFamily = options.fontFamily || 'helv';
      const addBookmark = options.addBookmark ?? true;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.tableOfContents2}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-foreground">{ui.tocTitle}</label>
              <input
                type="text"
                value={title}
                onChange={(e) => onChange('title', e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-background"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.font}</label>
                <select
                  value={fontFamily}
                  onChange={(e) => onChange('fontFamily', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value="helv">{ui.helveticaSansSerif}</option>
                  <option value="times">{ui.timesNewRomanSerif}</option>
                  <option value="courier">{ui.courierMonospace}</option>
                </select>
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.fontSize}</label>
                <input
                  type="number"
                  min="9"
                  max="24"
                  value={fontSize}
                  onChange={(e) => onChange('fontSize', parseInt(e.target.value) || 12)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
            </div>
            <div className="pt-2 flex items-center justify-between text-xs">
              <span>{ui.generatePdfOutlineBookmark}</span>
              <input
                type="checkbox"
                checked={addBookmark}
                onChange={(e) => onChange('addBookmark', e.target.checked)}
                className="w-4 h-4 rounded text-primary"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'bookmark': {
      const title = options.title || '';
      const pageNumber = options.pageNumber ?? 1;
      const level = options.level ?? 1;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.addBookmark}
            </label>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-foreground">{ui.bookmarkTitle}</label>
              <input
                type="text"
                value={title}
                onChange={(e) => onChange('title', e.target.value)}
                placeholder={ui.eGChapter1}
                className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-background"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.targetPage}</label>
                <input
                  type="number"
                  min="1"
                  max={totalPages}
                  value={pageNumber}
                  onChange={(e) => onChange('pageNumber', parseInt(e.target.value) || 1)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.level}</label>
                <select
                  value={level}
                  onChange={(e) => onChange('level', parseInt(e.target.value) || 1)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value={1}>{ui.level1}</option>
                  <option value={2}>{ui.level2}</option>
                  <option value={3}>{ui.level3}</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'edit-metadata': {
      const title = options.title || '';
      const author = options.author || '';
      const subject = options.subject || '';
      const keywords = options.keywords || '';
      const creator = options.creator || 'PDFCraft';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.editPdfMetadata}
            </label>
            <div className="space-y-2 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.title}</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => onChange('title', e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.author}</label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => onChange('author', e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.subject}</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => onChange('subject', e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.keywords}</label>
                <input
                  type="text"
                  value={keywords}
                  onChange={(e) => onChange('keywords', e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.creator}</label>
                <input
                  type="text"
                  value={creator}
                  onChange={(e) => onChange('creator', e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'organize-pdf': {
      const sortMode = options.sortMode || 'original';
      const customOrder = options.customOrder || '';
      const rotateAll = options.rotateAll ?? 0;
      const deletePages = options.deletePages || '';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.pageOrganizationSettings}
            </label>
            <div className="space-y-2">
              <label className="text-xs font-medium text-foreground block">{ui.pageReorderSequence}</label>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {[
                  { id: 'original', label: ui.originalOrder },
                  { id: 'reverse', label: ui.reverseAll },
                  { id: 'odd-first', label: ui.oddPagesFirst },
                  { id: 'even-first', label: ui.evenPagesFirst },
                  { id: 'custom', label: ui.customSequence },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onChange('sortMode', m.id)}
                    className={`py-1.5 px-2.5 rounded-lg border text-left font-medium transition-all ${
                      sortMode === m.id
                        ? 'border-primary bg-primary/10 text-primary font-bold'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              {sortMode === 'custom' && (
                <div className="pt-1.5">
                  <input
                    type="text"
                    value={customOrder}
                    onChange={(e) => onChange('customOrder', e.target.value)}
                    placeholder={ui.eG1325}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-border bg-background"
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.rotateAllPages}</label>
                <select
                  value={rotateAll}
                  onChange={(e) => onChange('rotateAll', parseInt(e.target.value, 10) || 0)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value={0}>{ui.noRotation0}</option>
                  <option value={90}>{ui.clockwise90}</option>
                  <option value={180}>{ui.rotate180}</option>
                  <option value={270}>{ui.counterClockwise90}</option>
                </select>
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.deletePagesOptional}</label>
                <input
                  type="text"
                  value={deletePages}
                  onChange={(e) => onChange('deletePages', e.target.value)}
                  placeholder={ui.eG24}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'pdf-multi-tool': {
      const reversePages = options.reversePages ?? false;
      const stripBlank = options.stripBlank ?? false;
      const batchRotate = options.batchRotate ?? 0;
      const insertBlank = options.insertBlank || 'none';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.multiTaskBatchPipeline}
            </label>
            <div className="space-y-2 text-xs">
              <label className="flex items-center justify-between p-2 rounded-lg border border-border/50 hover:bg-muted/40 cursor-pointer">
                <span>{ui.reversePageSequence}</span>
                <input
                  type="checkbox"
                  checked={reversePages}
                  onChange={(e) => onChange('reversePages', e.target.checked)}
                  className="rounded text-primary accent-primary"
                />
              </label>
              <label className="flex items-center justify-between p-2 rounded-lg border border-border/50 hover:bg-muted/40 cursor-pointer">
                <span>{ui.autoStripBlankPages}</span>
                <input
                  type="checkbox"
                  checked={stripBlank}
                  onChange={(e) => onChange('stripBlank', e.target.checked)}
                  className="rounded text-primary accent-primary"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <div>
                <label className="text-muted-foreground block mb-1">{ui.batchRotate}</label>
                <select
                  value={batchRotate}
                  onChange={(e) => onChange('batchRotate', parseInt(e.target.value, 10) || 0)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value={0}>{ui.keepAngle0}</option>
                  <option value={90}>+90°</option>
                  <option value={180}>180°</option>
                  <option value={270}>+270° (-90°)</option>
                </select>
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">{ui.insertBlankPages}</label>
                <select
                  value={insertBlank}
                  onChange={(e) => onChange('insertBlank', e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background"
                >
                  <option value="none">{ui.none}</option>
                  <option value="every-page">{ui.afterEveryPage}</option>
                  <option value="at-end">{ui.atDocumentEnd}</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'rotate-custom': {
      const angle = options.angle ?? 90;
      const direction = options.direction || 'clockwise';
      const scope = options.scope || 'all';
      const customPages = options.customPages || '';

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.customRotationSettings}
            </label>

            {/* Quick angle buttons */}
            <div className="space-y-1.5">
              <label className="text-xs text-foreground font-medium">{ui.presetAngles}</label>
              <div className="grid grid-cols-4 gap-1.5 text-xs">
                {[90, 180, 270, 0].map((deg) => (
                  <button
                    key={deg}
                    type="button"
                    onClick={() => onChange('angle', deg)}
                    className={`py-1.5 rounded-lg border text-center font-medium transition-all ${
                      angle === deg
                        ? 'border-primary bg-primary/10 text-primary font-bold'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {deg === 0 ? ui.reset0 : `${deg}°`}
                  </button>
                ))}
              </div>
            </div>

            {/* Stepless Angle Slider */}
            <div className="space-y-1 pt-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">{ui.fineTuneAngle}</span>
                <span className="text-primary font-bold">{angle}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                step="1"
                value={angle}
                onChange={(e) => onChange('angle', parseInt(e.target.value, 10) || 0)}
                className="w-full accent-primary"
              />
            </div>

            {/* Rotation Direction */}
            <div className="grid grid-cols-2 gap-2 text-xs pt-1">
              {[
                { id: 'clockwise', label: ui.clockwise },
                { id: 'counter-clockwise', label: ui.counterClockwise },
              ].map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => onChange('direction', d.id)}
                  className={`py-1.5 px-2 rounded-lg border text-center font-medium transition-all ${
                    direction === d.id
                      ? 'border-primary bg-primary/10 text-primary font-bold'
                      : 'border-border text-muted-foreground hover:bg-muted'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            {/* Rotation Scope */}
            <div className="space-y-1.5 pt-1">
              <label className="text-xs text-foreground font-medium">{ui.applyScope}</label>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {[
                  { id: 'all', label: ui.allPages },
                  { id: 'odd', label: ui.oddPagesOnly },
                  { id: 'even', label: ui.evenPagesOnly },
                  { id: 'custom', label: ui.customPages },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onChange('scope', s.id)}
                    className={`py-1.5 px-2 rounded-lg border text-center font-medium transition-all ${
                      scope === s.id
                        ? 'border-primary bg-primary/10 text-primary font-bold'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              {scope === 'custom' && (
                <div className="pt-1">
                  <input
                    type="text"
                    value={customPages}
                    onChange={(e) => onChange('customPages', e.target.value)}
                    placeholder={ui.eG135}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-border bg-background"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    case 'overlay-pdf': {
      const mode = options.mode || 'overlay';
      const pageRange = options.pageRange || 'all';
      const loop = options.loop ?? true;
      const opacity = options.opacity ?? 100;
      const scale = options.scale ?? 100;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.overlayUnderlaySettings}
            </label>

            {/* Mode: Overlay vs Underlay */}
            <div className="space-y-1.5">
              <label className="text-xs text-foreground font-medium">{ui.layerPlacement}</label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: 'overlay', label: ui.foregroundOverlay },
                  { id: 'underlay', label: ui.backgroundUnderlay },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onChange('mode', m.id)}
                    className={`py-2 px-2.5 rounded-lg border text-center font-medium transition-all ${
                      mode === m.id
                        ? 'border-primary bg-primary/10 text-primary font-bold'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Opacity slider */}
            <div className="space-y-1 pt-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">{ui.layerOpacity}</span>
                <span className="text-primary font-bold">{opacity}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                value={opacity}
                onChange={(e) => onChange('opacity', parseInt(e.target.value, 10) || 100)}
                className="w-full accent-primary"
              />
            </div>

            {/* Scale slider */}
            <div className="space-y-1 pt-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">{ui.layerScale}</span>
                <span className="text-primary font-bold">{scale}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="150"
                step="5"
                value={scale}
                onChange={(e) => onChange('scale', parseInt(e.target.value, 10) || 100)}
                className="w-full accent-primary"
              />
            </div>

            {/* Loop layer switch */}
            <label className="flex items-center justify-between p-2 rounded-lg border border-border/50 hover:bg-muted/40 cursor-pointer text-xs">
              <span>{ui.loopOverlayIfFewerPages}</span>
              <input
                type="checkbox"
                checked={loop}
                onChange={(e) => onChange('loop', e.target.checked)}
                className="rounded text-primary accent-primary"
              />
            </label>

            {/* Target page range */}
            <div className="space-y-1 pt-1">
              <label className="text-xs text-foreground font-medium">{ui.targetPageScope}</label>
              <input
                type="text"
                value={pageRange}
                onChange={(e) => onChange('pageRange', e.target.value)}
                placeholder={ui.emptyForAllOrEG}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-border bg-background"
              />
            </div>
          </div>
        </div>
      );
    }

    case 'compare-pdfs': {
      const compareMode = options.compareMode || 'side-by-side';
      const checkText = options.checkText ?? true;
      const checkStyle = options.checkStyle ?? true;
      const ignoreHeaderFooter = options.ignoreHeaderFooter ?? false;

      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-border/70 bg-card p-4 space-y-3">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
              {ui.documentComparisonRules}
            </label>

            {/* Comparison view mode */}
            <div className="space-y-1.5">
              <label className="text-xs text-foreground font-medium">{ui.diffPresentationMode}</label>
              <div className="grid grid-cols-3 gap-1.5 text-xs">
                {[
                  { id: 'side-by-side', label: ui.sideBySide },
                  { id: 'overlay-heatmap', label: ui.visualOverlay },
                  { id: 'summary-report', label: ui.diffSummary },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onChange('compareMode', m.id)}
                    className={`py-1.5 px-1.5 rounded-lg border text-center font-medium transition-all ${
                      compareMode === m.id
                        ? 'border-primary bg-primary/10 text-primary font-bold'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Diff scopes */}
            <div className="space-y-2 text-xs pt-1">
              <label className="flex items-center justify-between p-2 rounded-lg border border-border/50 hover:bg-muted/40 cursor-pointer">
                <span>{ui.compareTextContentAddDelMod}</span>
                <input
                  type="checkbox"
                  checked={checkText}
                  onChange={(e) => onChange('checkText', e.target.checked)}
                  className="rounded text-primary accent-primary"
                />
              </label>
              <label className="flex items-center justify-between p-2 rounded-lg border border-border/50 hover:bg-muted/40 cursor-pointer">
                <span>{ui.compareTypographyFormatting}</span>
                <input
                  type="checkbox"
                  checked={checkStyle}
                  onChange={(e) => onChange('checkStyle', e.target.checked)}
                  className="rounded text-primary accent-primary"
                />
              </label>
              <label className="flex items-center justify-between p-2 rounded-lg border border-border/50 hover:bg-muted/40 cursor-pointer">
                <span>{ui.ignoreHeadersFootersPageNums}</span>
                <input
                  type="checkbox"
                  checked={ignoreHeaderFooter}
                  onChange={(e) => onChange('ignoreHeaderFooter', e.target.checked)}
                  className="rounded text-primary accent-primary"
                />
              </label>
            </div>
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
