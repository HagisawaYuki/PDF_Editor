"use client";

import { Box, Button, FileUpload, Input, InputGroup, Stack, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { HiUpload } from "react-icons/hi";

export default function PdfUpload() {
    const [file, setFile] = useState<File | null>(null);
    const [fileName, setFileName] = useState<string>(file ? file.name.replace(/\.pdf$/i, "") : "");

    useEffect(() => {
        if (file) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setFileName(file.name.replace(/\.pdf$/i, ""));
            
        }
    }, [file]);


    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const res = await fetch("https://backend-wandering-tree-6426.fly.dev/pdf/division", {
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
        a.download = fileName + ".pdf";
        a.click();

        window.URL.revokeObjectURL(url);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
          setFile(e.target.files[0]);
        }
    };

  return (
    <Box display="flex" justifyContent='center'>
        <Box bg="#EEE" w="80%" marginTop="5%" padding="5%" paddingTop="3%" paddingBottom="5%">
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
                    <FileUpload.Root accept={["application/pdf"]} name="file" onChange={handleFileChange}>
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
                {file && <Box>
                    <Stack mb="5%" mt="5%">
                        <Text as="b">削除後のPDFファイル名を入力</Text>
                        <InputGroup endAddon=".pdf" bg="white">
                            <Input 
                                value={fileName}
                                onChange={(e) => setFileName(e.target.value)}
                            ></Input>
                        </InputGroup>
                    </Stack>
                    <Box margin="5%" marginBottom="0%">
                        <Button colorPalette="blue" type="submit">アップロード</Button>
                    </Box>
                </Box>}
            </form>
        </Box>
    </Box>
  );
}