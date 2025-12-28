"use client";

import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

import { Document, Page, pdfjs } from "react-pdf";
import { useEffect, useState } from "react";
import { Box, Button, Checkbox, Input, InputGroup, Stack, Text } from "@chakra-ui/react";

// pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.mjs";
pdfjs.GlobalWorkerOptions.workerSrc = 
  `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.mjs`;

type Props = {
  file: File;
};

export default function PdfViewerClient({ file }: Props) {
    const [fileUrl, setFileUrl] = useState<string | null>(null);
    const [numPages, setNumPages] = useState<number>(0);
    const [selectedPages, setSelectedPages] = useState<number[]>([]);
    const [fileName, setFileName] = useState<string>(file ? file.name.replace(/\.pdf$/i, "") : "");

    useEffect(() => {
        if (file) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setFileName(file.name.replace(/\.pdf$/i, ""));
            
        }
    }, [file]);

    // ページ番号を選択(追加)・削除する関数
    const togglePage = (page: number) => {
        setSelectedPages((prev) =>
        prev.includes(page)
            ? prev.filter((p) => p !== page)
            : [...prev, page]
        );
    };

    // ファイルが変わったときだけ作成
    // if (!fileUrl) {
    //     setFileUrl(URL.createObjectURL(file));
    // }

    useEffect(() => {
        if (file) {
            const url = URL.createObjectURL(file);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setFileUrl(url);

            return () => URL.revokeObjectURL(url);
        }
    }, [file]);

    const sendSelectedDeletePages = async (pages: number[]) => {
        if (!file) {
            alert("PDFファイルが選択されていません");
            return;
        }

        const formData = new FormData();

        // PDFファイル本体
        formData.append("file", file);

        // 配列は JSON にして送る
        formData.append("pages", JSON.stringify(pages));
        // console.log("API URL:", process.env.NEXT_PUBLIC_API_URL);

        // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/pdf/delete`, {
        const res = await fetch("https://backend-wandering-tree-6426.fly.dev/pdf/delete", {
            method: "POST",
            body: formData,
        });
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = fileName+".pdf"; // ← ファイル名
        document.body.appendChild(a);
        a.click();

        // 後処理
        a.remove();
        window.URL.revokeObjectURL(url);
    };

    return (
        <Box>
            <Stack mb="5%" mt="5%">
                <Text as="b">削除後のPDFファイル名を入力</Text>
                <InputGroup endAddon=".pdf" bg="white">
                    <Input 
                        value={fileName}
                        onChange={(e) => setFileName(e.target.value)}
                    ></Input>
                </InputGroup>
            </Stack>
            
            
            <Button
                mt={4}
                colorPalette="red"
                marginBottom="5%"
                // isDisabled={selectedPages.length === 0}
                onClick={() => sendSelectedDeletePages(selectedPages)}
            >
                削除してダウンロード
            </Button>
            <Box maxH="80vh" overflowX="auto" overflowY="auto">
                <Document
                    file={fileUrl}
                    onLoadSuccess={({ numPages }) => setNumPages(numPages)}
                    onLoadError={(err) => {
                        console.error("PDF load error", err);
                    }}
                >
                    {numPages > 0 && Array.from({ length: numPages }, (_, index) => {
                        const pageNumber = index + 1;
                        const checked = selectedPages.includes(pageNumber);

                        return (
                            <Box key={pageNumber} mb={6}>
                                <Checkbox.Root
                                    checked={checked}
                                    onCheckedChange={() => togglePage(pageNumber)}
                                    mb={2}
                                >
                                    <Checkbox.HiddenInput />
                                    <Checkbox.Control />
                                    <Checkbox.Label>
                                        Page {pageNumber}
                                    </Checkbox.Label>
                                </Checkbox.Root>

                                <Page pageNumber={pageNumber} width={300}/>
                            </Box>
                        );
                    })}
                </Document>
            </Box>
        </Box>
    );
}
