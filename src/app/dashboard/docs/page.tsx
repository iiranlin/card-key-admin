const responseTags = [
  { label: "成功", tone: "success", text: "卡密有效并绑定设备" },
  { label: "失败", tone: "danger", text: "卡密不存在" },
  { label: "失败", tone: "danger", text: "卡密已被其他设备使用" },
  { label: "失败", tone: "danger", text: "卡密已过期" },
];

const logicPoints = [
  "卡密只能绑定一个设备 ID。",
  "第一次使用时自动绑定设备。",
  "已绑定设备再次使用允许通过。",
  "不同设备使用同一卡密会被拒绝。",
];

export default function DocsPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-white/70 bg-white/85 p-6 shadow-[0_20px_55px_rgba(18,57,130,0.08)] dark:border-white/10 dark:bg-white/6 dark:shadow-[0_20px_55px_rgba(0,0,0,0.25)]">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">开发者文档</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">接口说明</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300/80">
          用于客户端校验卡密状态与设备绑定关系。接口为幂等校验接口，首次调用会自动完成绑定，后续同设备重复调用允许继续通过。
        </p>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-[28px] border border-white/70 bg-white/85 p-6 shadow-[0_20px_55px_rgba(18,57,130,0.08)] dark:border-white/10 dark:bg-white/6 dark:shadow-[0_20px_55px_rgba(0,0,0,0.25)]">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-blue-500 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-white">
              GET
            </span>
            <code className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700 dark:bg-white/8 dark:text-slate-200">
              /api/getKey
            </code>
          </div>

          <div className="mt-6 space-y-4 text-sm text-slate-700 dark:text-slate-200">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-slate-950/35">
              <p className="font-semibold">参数</p>
              <ul className="mt-3 space-y-2 text-slate-600 dark:text-slate-300/80">
                <li>
                  <code>key</code>：卡密
                </li>
                <li>
                  <code>device</code>：设备唯一 ID
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-slate-950/35">
              <p className="font-semibold">逻辑说明</p>
              <ul className="mt-3 space-y-2 text-slate-600 dark:text-slate-300/80">
                {logicPoints.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        <article className="rounded-[28px] border border-slate-900/70 bg-slate-950 p-6 text-slate-100 shadow-[0_24px_70px_rgba(6,16,35,0.35)]">
          <p className="text-sm font-medium text-slate-400">示例请求</p>
          <pre className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-blue-100">
            <code>{`GET /api/getKey?key=XXXX&device=设备ID

示例：
/api/getKey?key=KM-ABCD-1234-EFGH&device=DEVICE-001`}</code>
          </pre>

          <div className="mt-6">
            <p className="text-sm font-medium text-slate-400">返回状态说明</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {responseTags.map((item) => (
                <span
                  key={item.text}
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                    item.tone === "success"
                      ? "bg-emerald-500/18 text-emerald-200 ring-1 ring-emerald-400/25"
                      : "bg-rose-500/18 text-rose-200 ring-1 ring-rose-400/25"
                  }`}
                >
                  {item.label} · {item.text}
                </span>
              ))}
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
