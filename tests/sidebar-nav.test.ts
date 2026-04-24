import test from "node:test";
import assert from "node:assert/strict";

import {
  isSerializableSidebarItems,
  resolveSidebarIcon,
  type SidebarItem,
} from "@/components/sidebar-nav";

test("侧边栏菜单项必须是可序列化的纯对象", () => {
  const items: SidebarItem[] = [
    {
      href: "/dashboard/keys",
      label: "卡密管理",
      iconName: "key",
    },
    {
      href: "/dashboard/docs",
      label: "接口说明",
      iconName: "book",
    },
  ];

  assert.equal(isSerializableSidebarItems(items), true);
});

test("图标名称必须能解析到实际图标组件", () => {
  assert.ok(resolveSidebarIcon("key"));
  assert.ok(resolveSidebarIcon("book"));
});
