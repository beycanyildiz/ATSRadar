// Re-export from simple PDF viewer (iframe-based, no react-pdf dependency)
// This avoids webpack bundling issues with pdfjs-dist
export {
    PDFViewer,
    PDFPreviewCard,
    PDFViewerModal,
} from "./pdf-viewer-simple";
