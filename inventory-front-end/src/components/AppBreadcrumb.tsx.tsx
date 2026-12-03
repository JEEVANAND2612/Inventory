"use client"

import {
  Breadcrumb,
  Text,
} from "@chakra-ui/react"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/store"
import NextLink from "next/link"

const menuMap: Record<string, { label: string; href: string }> = {
  
  organization: { label: "Organization", href: "/settings/organization" },
  users: { label: "Users", href: "/settings/users" },
  cacategories: { label: "Categories", href: "/settings/cacategories" },
  warehouses: { label: "Warehouses", href: "/settings/warehouses" },
}

export default function AppBreadcrumb() {
  const activeMenu = useSelector(
    (state: RootState) => state.ui.activeMenu
  )

  if (!activeMenu || !menuMap[activeMenu]) return null

  const current = menuMap[activeMenu]

  return (
    <Breadcrumb.Root>
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link as={NextLink} href="/settings">
            Setting
          </Breadcrumb.Link>
        </Breadcrumb.Item>

        <Breadcrumb.Separator />

        <Breadcrumb.Item>
          <Text fontWeight="medium" color="teal.700">
            {current.label}
          </Text>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>
  )
}
