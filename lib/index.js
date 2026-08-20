import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "训练分化计划";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "workout_split",
    description: "训练分化计划：按参数精确计算，返回详细结果。",
    parameters: {"days_per_week":{"type":"number","description":"每周训练天数（3/4/5），默认3"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const days = Number(a.days_per_week || 3);
  const plans = {
    3: ["周一 上肢推+核心", "周三 下肢+臀", "周五 上肢拉+有氧"],
    4: ["周一 胸+三头", "周二 背+二头", "周四 腿+肩", "周六 有氧+核心"],
    5: ["周一 推", "周二 拉", "周四 腿", "周五 上肢补充", "周六 全身轻量+有氧"],
  };
  return { output: { days_per_week: days, plan: plans[days] || plans[3], note: "分化训练参考：3天推拉腿、4天上下肢+补充、5天推拉腿循环。新手建议每周3次全身训练起步。" } };
})(args),
  }));
}

export { apply, inject, name };
