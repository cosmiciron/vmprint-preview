import type { VmprintInteractionHit, VmprintInteractionOverlayModel, VmprintInteractionPage, VmprintInteractionSelectionMode, VmprintInteractionSelectionPoint, VmprintInteractionSelectionState } from '@vmprint/engine';
/**
 * Common font configuration used by VMPrint components.
 */
export interface FontConfig {
    name: string;
    family: string;
    weight: number;
    style: 'normal' | 'italic';
    src: string;
    unicodeRange?: string;
    enabled: boolean;
    fallback: boolean;
}
/**
 * Stream-like target for VMPrint output contexts.
 */
export interface VmprintOutputStream {
    write(chunk: Uint8Array | string): void;
    end(): void;
}
/**
 * Status event emitted during web font loading.
 */
export interface WebFontProgressEvent {
    src: string;
    resolvedSrc: string;
    loadedBytes: number;
    totalBytes?: number;
    percent?: number;
    phase: 'cache-hit' | 'downloading' | 'finalizing' | 'caching' | 'complete';
}
export type CanvasTarget = HTMLCanvasElement | OffscreenCanvas | CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
export type RenderPageToCanvasOptions = {
    scale?: number;
    dpi?: number;
    clear?: boolean;
    backgroundColor?: string;
};
export type PreviewFontSource = {
    name: string;
    family: string;
    weight?: number;
    style?: 'normal' | 'italic';
    src: string;
    enabled?: boolean;
    fallback?: boolean;
    unicodeRange?: string;
};
export type PreviewFontsOptions = {
    catalogUrl?: string;
    repositoryBaseUrl?: string;
    cache?: boolean | {
        persistent?: boolean;
        dbName?: string;
        storeName?: string;
        namespace?: string;
    };
    aliases?: Record<string, string>;
    fonts?: PreviewFontSource[];
};
export type PreviewOptions = {
    fonts?: PreviewFontsOptions;
    onFontProgress?: (event: WebFontProgressEvent) => void;
};
export type SvgExportOptions = {
    textMode?: 'glyph-path' | 'text';
};
export type PreviewLayoutSnapshotTextFragment = {
    text: string;
    width?: number;
    ascent?: number;
    descent?: number;
    fontFamily?: string;
};
export type PreviewLayoutSnapshotLineMetric = {
    index: number;
    top: number;
    baseline: number;
    bottom: number;
    height: number;
    fontSize: number;
    referenceAscentScale: number;
    ascent: number;
    descent: number;
};
export type PreviewLayoutSnapshotTextMetrics = {
    contentBox: {
        x: number;
        y: number;
        w: number;
        h: number;
    };
    paragraphReferenceAscentScale: number;
    uniformLineHeight: number;
    lines: PreviewLayoutSnapshotLineMetric[];
};
export type PreviewLayoutSnapshotInteractionRegion = {
    sourceId: string;
    originSourceId?: string;
    clonedFromSourceId?: string;
    engineKey?: string;
    sourceType?: string;
    fragmentIndex: number;
    isContinuation: boolean;
    generated: boolean;
    transformKind?: 'clone' | 'split' | 'morph';
    selectableText: boolean;
    containerSourceId?: string;
    containerType?: string;
    containerEngineKey?: string;
};
export type PreviewLayoutSnapshotBox = {
    type: string;
    x: number;
    y: number;
    w: number;
    h: number;
    style?: {
        backgroundColor?: string;
        borderColor?: string;
        color?: string;
        borderWidth?: number;
        textAlign?: string;
        fontSize?: number;
        lineHeight?: number;
        paddingTop?: number;
        paddingRight?: number;
        paddingBottom?: number;
        paddingLeft?: number;
    };
    lines?: PreviewLayoutSnapshotTextFragment[][];
    textMetrics?: PreviewLayoutSnapshotTextMetrics;
    interaction?: PreviewLayoutSnapshotInteractionRegion;
    meta?: {
        sourceId?: string;
        engineKey?: string;
        sourceType?: string;
        fragmentIndex?: number;
        isContinuation?: boolean;
        pageIndex?: number;
    };
};
export type PreviewLayoutSnapshotPage = {
    index: number;
    width: number;
    height: number;
    boxes: PreviewLayoutSnapshotBox[];
};
export type PreviewTextCharBox = {
    x0: number;
    x1: number;
    y0: number;
    y1: number;
    lineIndex: number;
    charIndex: number;
    absoluteOffset: number;
    char: string;
};
export type PreviewTextLayoutModel = {
    sourceId: string;
    box: PreviewLayoutSnapshotBox;
    charBoxes: PreviewTextCharBox[];
    totalLength: number;
};
export type PreviewTextSelectionPoint = {
    sourceId: string;
    x: number;
    y: number;
    absoluteOffset: number;
};
export type PreviewTextSelectionState = {
    sourceId: string;
    selectedOffsets: number[];
    caretOffset: number;
};
export type PreviewSelectionOverlayOptions = {
    selectedSourceId?: string | null;
    selection?: PreviewTextSelectionState | null;
    strokeColor?: string;
    outlineColor?: string;
    selectionFill?: string;
    caretColor?: string;
    lineWidth?: number;
};
export type PreviewTextLayoutDefaults = {
    fontFamily?: string;
    fontSize?: number;
    lineHeight?: number;
};
export type PreviewSession = {
    getPageCount(): number;
    getPageSize(): {
        width: number;
        height: number;
    };
    getLayoutSnapshotPages(): PreviewLayoutSnapshotPage[];
    getInteractionSnapshotPages(): VmprintInteractionPage[];
    hitTestPageInteraction(pageIndex: number, x: number, y: number): VmprintInteractionHit | null;
    createPageSelectionPoint(pageIndex: number, x: number, y: number): VmprintInteractionSelectionPoint | null;
    resolvePageSelection(pageIndex: number, anchor: VmprintInteractionSelectionPoint | null | undefined, focusPoint: {
        x: number;
        y: number;
    }, mode?: VmprintInteractionSelectionMode): VmprintInteractionSelectionState | null;
    buildPageInteractionOverlay(pageIndex: number, selection: VmprintInteractionSelectionState | null | undefined, selectedTargetId?: string | null): VmprintInteractionOverlayModel | null;
    getPageInteractionSelectionText(pageIndex: number, selection: VmprintInteractionSelectionState | null | undefined): string;
    getPageInteractionSelectionMarkdown(pageIndex: number, selection: VmprintInteractionSelectionState | null | undefined): string;
    isDestroyed(): boolean;
    renderPageToCanvas(pageIndex: number, target: CanvasTarget, options?: RenderPageToCanvasOptions): Promise<void>;
    exportPdf(): Promise<Uint8Array>;
    exportSvgPage(pageIndex: number, options?: SvgExportOptions): Promise<string>;
    exportSvgPages(options?: SvgExportOptions): Promise<string[]>;
    updateDocument(nextDocumentInput: unknown): Promise<void>;
    destroy(): void;
};
export declare const getSelectablePreviewBoxes: (page: PreviewLayoutSnapshotPage | null) => PreviewLayoutSnapshotBox[];
export declare const hitTestPreviewBox: (page: PreviewLayoutSnapshotPage | null, x: number, y: number) => PreviewLayoutSnapshotBox | null;
export declare const buildPreviewTextLayoutModel: (box: PreviewLayoutSnapshotBox | null, defaults?: PreviewTextLayoutDefaults) => PreviewTextLayoutModel | null;
export declare const getNearestPreviewSelectionOffset: (layout: PreviewTextLayoutModel, x: number, y: number) => number;
export declare const getPreviewSpatiallySelectedOffsets: (layout: PreviewTextLayoutModel, anchor: PreviewTextSelectionPoint, point: {
    x: number;
    y: number;
}) => number[];
export declare const buildPreviewContinuousSelectedOffsets: (layout: PreviewTextLayoutModel, anchorOffset: number, caretOffset: number) => number[];
export declare const normalizePreviewSelectedOffsets: (layout: PreviewTextLayoutModel, offsets: number[]) => number[];
export declare const getPreviewCaretRect: (layout: PreviewTextLayoutModel, offset: number) => {
    x: number;
    y0: number;
    y1: number;
} | null;
export declare const drawPreviewSelectionOverlay: (page: PreviewLayoutSnapshotPage | null, target: CanvasTarget, options?: PreviewSelectionOverlayOptions) => void;
export declare const createVMPrintPreview: (documentInput?: unknown, options?: PreviewOptions) => Promise<PreviewSession>;
export default createVMPrintPreview;
