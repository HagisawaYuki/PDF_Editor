'use client';


import { Button, Flex, Menu, Portal, Text, Link } from '@chakra-ui/react';


export default function Header() {
  const menus = [
    {text: "分割", href: "/division"},
    {text: "ページ削除", href: "/delete"},
  ]

  return (
    <Flex justify="space-between" align="center" p={4} bg="gray.100">
      <Link href="/">
          <Text fontSize="xl" fontWeight="bold">
              PDF編集サイト
          </Text>
      </Link>
      <Flex align="center" gap={4}>
        <Menu.Root>
          <Menu.Trigger asChild>
            <Button variant="outline" size="sm">
              メニュー
            </Button>
          </Menu.Trigger>
          <Portal>
            <Menu.Positioner>
              <Menu.Content>
                {menus.map((menu, idx) => {
                  return(
                    <Menu.Item key={idx} value={menu.href} bg="white">
                      <Link href={menu.href}>
                        {menu.text}
                      </Link>
                    </Menu.Item>
                  )
                })}
              </Menu.Content>
            </Menu.Positioner>
          </Portal>
        </Menu.Root>
      </Flex>
    </Flex>
  );
}
