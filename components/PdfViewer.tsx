// components/PdfViewer.tsx

import dynamic from "next/dynamic";

// SSR を無効化してクライアント側でのみロード
const PdfViewerClient = dynamic(() => import("./PdfViewerClient"), { ssr: false });

interface PdfViewerProps {
  file: File | null;
}

const PdfViewer = ({ file }: PdfViewerProps) => {
  if (!file) return null;
  return <PdfViewerClient file={file} />;
};

export default PdfViewer;
