declare module "virtual:plugin-catalog" {
  const data: { generatedAt: string; plugins: import("./plugins/lib.ts").Plugin[] };
  export default data;
}

declare module "virtual:home-boards" {
  const boards: import("./plugins/lib.ts").HomeBoards;
  export default boards;
}

declare module "virtual:home-summary" {
  const summary: import("./plugins/lib.ts").HomeSummary;
  export default summary;
}

declare module "virtual:compat-index" {
  const index: { major: number; count: number }[];
  export default index;
}

declare module "virtual:topic-index" {
  const index: import("./plugins/topics.ts").TopicIndexItem[];
  export default index;
}

declare module "virtual:delisted" {
  const data: import("./plugins/delisted.ts").DelistedData;
  export default data;
}
