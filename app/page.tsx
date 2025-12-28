"use client";

// import { useEffect, useState } from "react";
import { Box, Button, Grid, Text } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { RiArrowRightLine } from "react-icons/ri";

export default function Home() {
  // const [message, setMessage] = useState("loading...");

  // useEffect(() => {
  //   fetch("http://localhost:8000/ping")
  //     .then((res) => res.json())
  //     .then((data) => setMessage(data.message))
  //     .catch((err) => {
  //       console.error(err);
  //       setMessage("error");
  //     });
  // }, []);
  const router = useRouter();

  return (
    <Box display="flex" justifyContent='center'>
      <Box bg="#EEE" w="80%" marginTop="5%" padding="5%" paddingTop="3%" paddingBottom="5%">
        <Box margin="5%">
          <Text as="b" fontSize="2xl">編集内容を選択</Text>
        </Box>
        <Grid templateColumns="repeat(2, 1fr)" gap="6">
          <Button colorPalette="blue" onClick={() => {router.push("/division");}}>
            <Text>
              分割
            </Text>
            <RiArrowRightLine />
          </Button>
          <Button colorPalette="blue" onClick={() => {router.push("/delete");}}>
            <Text>
              削除
            </Text>
            <RiArrowRightLine />
          </Button>
        </Grid>
      </Box>
    </Box>
  );
}
