import test from "node:test";
import assert from "node:assert/strict";

import { shouldUseSecureCookie } from "@/lib/request";

test("HTTP 请求在生产环境也不应强制使用 Secure Cookie", () => {
  const request = new Request("http://120.46.222.240:18026/api/auth/login", {
    method: "POST",
  });

  assert.equal(shouldUseSecureCookie(request), false);
});

test("HTTPS 请求应使用 Secure Cookie", () => {
  const request = new Request("https://example.com/api/auth/login", {
    method: "POST",
  });

  assert.equal(shouldUseSecureCookie(request), true);
});

test("反向代理场景优先信任 x-forwarded-proto", () => {
  const request = new Request("http://127.0.0.1:3000/api/auth/login", {
    method: "POST",
    headers: {
      "x-forwarded-proto": "https",
    },
  });

  assert.equal(shouldUseSecureCookie(request), true);
});
