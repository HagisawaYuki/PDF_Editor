"use client";

import { Box, Button, FileUpload, Text } from "@chakra-ui/react";
import { HiUpload } from "react-icons/hi";

export default function PdfUpload() {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const res = await fetch("http://localhost:8000/pdf/division", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
        throw new Error("Upload failed");
    }

    const blob = await res.blob();

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "result.pdf";
    a.click();

    window.URL.revokeObjectURL(url);
  };

  return (
    <Box display="flex" justifyContent='center'>
        <Box bg="#EEE" w="50%" marginTop="5%" padding="5%" paddingTop="3%" paddingBottom="5%">
            <Box marginBottom="5%" display="flex" justifyContent='center'>
                <Text as="b" fontSize="2xl">分割ページ</Text>
                
            </Box>
            <Box marginBottom="5%" display="flex" justifyContent='center'>
                <Text>印刷用に4ページ分が1ページにまとめられたPDFファイルが作成されます。</Text>
            </Box>
            <form onSubmit={handleSubmit}>
                <Box>
                    <Text as="b" fontSize="2md">PDFファイルをアップロードしてください</Text>
                </Box>
                <Box margin="5%">
                    <FileUpload.Root accept={["application/pdf"]} name="file">
                        <FileUpload.HiddenInput />
                        <FileUpload.Trigger asChild>
                            <Button colorPalette="#FFF" size="sm">
                                
                                <HiUpload /> 
                                <Text>Upload file</Text>
                            </Button>
                        </FileUpload.Trigger>
                        <FileUpload.List />
                    </FileUpload.Root>
                </Box>
                <Box margin="5%" marginBottom="0%">
                <Button colorPalette="blue" type="submit">アップロード</Button>
                </Box>
            </form>
        </Box>
    </Box>
  );
}