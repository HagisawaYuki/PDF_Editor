
"use client"
// pages/index.tsx
import React, { useState } from "react";
import { Box, Heading, FileUpload, Button, Text } from "@chakra-ui/react";
import PdfViewer from "../../components/PdfViewer";
import { HiUpload } from "react-icons/hi";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <Box display="flex" justifyContent='center'>
        <Box bg="#EEE" w="80%" marginTop="5%" padding="5%" paddingTop="3%" paddingBottom="5%">
            <Heading mb={4}>PDF ページ削除</Heading>
            {/* <Input type="file" w="80%" accept="application/pdf" onChange={handleFileChange} mb={4} /> */}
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
            <Box>
                <PdfViewer key={file?.name} file={file} />
            </Box>
        </Box>
    </Box>
  );
}
