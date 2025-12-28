
"use client"
// pages/index.tsx
import React, { useState } from "react";
import { Box, FileUpload, Button, Text, VStack } from "@chakra-ui/react";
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
              <VStack>
                  <Text as="b" fontSize="2xl">PDF ページ削除</Text>
                  <Text>選択されたページが削除され、新しいPDFファイルがダウンロードされます。</Text>
                  
              </VStack>
              <Box mt="5%">
                <Text as="b" fontSize="2md">PDFファイルをアップロードしてください</Text>
              </Box>
              
              <Box m="5%">
                  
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
              
              <Box>
                  <PdfViewer key={file?.name} file={file} />
              </Box>
          </Box>
      </Box>
  );
}
