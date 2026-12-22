declare module "virtual:pictures" {
  const pictures: Record<string, { w: number; h: number; s: [number, string][]; p?: [number, string][] } | undefined>;
  export default pictures;
}
