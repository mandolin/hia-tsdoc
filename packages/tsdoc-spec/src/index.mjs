/**
 * @lang zh-CN 旧编译链 TypeScript 提取工件的契约名。
 * @lang en Contract name of the legacy compilation-path TypeScript extraction.
 */
export const TSDOC_EXTRACTION_CONTRACT = "hia-tsdoc-extraction";
/**
 * @lang zh-CN 旧单文件 TypeScript 提取的精确草案版本。
 * @lang en Exact draft version of the legacy single-entry TypeScript extraction.
 */
export const TSDOC_EXTRACTION_CONTRACT_VERSION = "0.1.0-draft";
/**
 * @lang zh-CN 旧 TypeScript 提取 JSON Schema 的稳定标识。
 * @lang en Stable identifier for the legacy TypeScript extraction JSON Schema.
 */
export const TSDOC_EXTRACTION_SCHEMA_ID = "https://mandolin.github.io/HIA-Documentation/schemas/hia-tsdoc-extraction-0.1.0-draft.json";
/**
 * @lang zh-CN 旧 TypeScript 提取 profile 的版本标记。
 * @lang en Version label of the legacy TypeScript extraction profile.
 */
export const TSDOC_PROFILE_VERSION = "0.1.0-draft";

/**
 * @lang zh-CN 旧单文件扫描器产出的函数、类、接口和类型别名种类。
 * @lang en Kinds for functions, classes, interfaces and aliases emitted by the legacy single-entry scanner.
 */
export const TSDOC_SYMBOL_KINDS = Object.freeze({
  runtimeFunction: "ts-runtime-function",
  runtimeClass: "ts-runtime-class",
  interface: "ts-interface",
  typeAlias: "ts-type-alias"
});

/**
 * @lang zh-CN 旧扫描器区分运行时符号与仅类型符号的标记。
 * @lang en Legacy scanner labels that distinguish runtime symbols from type-only symbols.
 */
export const TSDOC_CLASSIFICATIONS = Object.freeze({
  runtime: "runtime",
  typeOnly: "type-only"
});

/**
 * @lang zh-CN 旧注释扫描器可识别的标签表，包含字段语言与性能说明。
 * @lang en Tags recognized by the legacy comment scanner, including field locale and performance notes.
 */
export const TSDOC_TAGS = Object.freeze([
  "public",
  "remarks",
  "param",
  "returns",
  "throws",
  "example",
  "deprecated",
  "beta",
  "alpha",
  "internal",
  "performance",
  "lang"
]);

/**
 * @lang zh-CN 原 TypeScript 提取工件的草案结构，要求契约身份和主要工件字段并允许扩展属性。
 * @lang en Draft structure for the original TypeScript extraction. It requires the identity and main artifact fields and permits extensions.
 */
export const TSDOC_EXTRACTION_JSON_SCHEMA = Object.freeze({
  $schema: "https://json-schema.org/draft/2020-12/schema",
  $id: TSDOC_EXTRACTION_SCHEMA_ID,
  type: "object",
  required: ["contract", "contractVersion", "producer", "profile", "source", "artifacts", "symbols", "comments", "diagnostics"],
  additionalProperties: true,
  properties: {
    contract: { const: TSDOC_EXTRACTION_CONTRACT },
    contractVersion: { const: TSDOC_EXTRACTION_CONTRACT_VERSION },
    producer: { type: "object" },
    profile: { type: "object" },
    source: { type: "object" },
    artifacts: { type: "array" },
    symbols: { type: "array" },
    comments: { type: "array" },
    diagnostics: { type: "array" },
    metadata: { type: "object" }
  }
});

/**
 * @lang zh-CN 规范化标签后查询旧提取的标签表。
 * @lang en Normalizes a tag and checks the legacy extraction registry.
 * @param {unknown} tag <lang><zh-CN>待检查的注释标签。</zh-CN><en>Annotation tag to inspect.</en></lang>
 * @returns {boolean} <lang><zh-CN>是否属于标签表。</zh-CN><en>Whether the tag is registered.</en></lang>
 */
export function isTSDocTag(tag) {
  return TSDOC_TAGS.includes(normalizeTSDocTag(tag));
}

/**
 * @lang zh-CN 将标签转换为小写文本并去掉开头的一个 @。
 * @lang en Converts a tag to lowercase text and removes one leading @.
 * @param {unknown} tag <lang><zh-CN>待检查的注释标签。</zh-CN><en>Annotation tag to inspect.</en></lang>
 * @returns {string} <lang><zh-CN>规范化标签文本。</zh-CN><en>Normalized tag text.</en></lang>
 */
export function normalizeTSDocTag(tag) {
  return String(tag).toLowerCase().replace(/^@/, "");
}

/** @lang zh-CN 新通用项目提取使用独立草案身份，原常量及schema保持。 @lang en Generic-project extraction uses a separate draft identity while original constants and schema stay unchanged. */
export { TSDOC_PROJECT_EXTRACTION_CONTRACT_VERSION, TSDOC_PROJECT_EXTRACTION_SCHEMA_ID, TSDOC_PROJECT_PROFILE_VERSION, TSDOC_PROJECT_EXTRACTION_JSON_SCHEMA, readTsDocExtraction } from "./project.mjs";
/** @lang zh-CN 无发射项目桥接采用独立草案身份。 @lang en Non-emitting project bridges use an independent draft identity. */
export {TSDOC_PROJECT_BRIDGE_CONTRACT_VERSION,TSDOC_PROJECT_BRIDGE_SCHEMA_ID,TSDOC_PROJECT_BRIDGE_JSON_SCHEMA} from "./project-bridge.mjs";
/**
 * @lang zh-CN 显式0.3类型表达式身份、种类与schema，旧常量和默认版本保持。
 * @lang en Explicit 0.3 type-expression identity, kinds and schemas, preserving legacy constants and defaults.
 */
export {TSDOC_STRUCTURED_PROJECT_VERSION,TSDOC_TYPE_EXPRESSION_KINDS,TSDOC_WRAPPED_PROJECT_VERSION,TSDOC_WRAPPED_TYPE_EXPRESSION_KINDS} from "./type-expressions.mjs";
export {TSDOC_STRUCTURED_EXTRACTION_SCHEMA_ID,TSDOC_STRUCTURED_BRIDGE_SCHEMA_ID,TSDOC_STRUCTURED_EXTRACTION_JSON_SCHEMA,TSDOC_STRUCTURED_BRIDGE_JSON_SCHEMA} from "./structured-project.mjs";
/**
 * @lang zh-CN 显式0.4包装schema，旧schema导出不变。
 * @lang en Explicit 0.4 wrapper schemas, retaining legacy schema exports.
 */
export {TSDOC_WRAPPED_EXTRACTION_SCHEMA_ID,TSDOC_WRAPPED_BRIDGE_SCHEMA_ID,TSDOC_WRAPPED_EXTRACTION_JSON_SCHEMA,TSDOC_WRAPPED_BRIDGE_JSON_SCHEMA} from "./wrapped-project.mjs";
