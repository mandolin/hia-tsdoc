/**
 * @lang zh-CN TypeScript 单文件 JSON 配置要求的精确版本。
 * @lang en Exact version required by the single-entry TypeScript JSON configuration.
 */
export const TSDOC_CONFIG_SCHEMA_VERSION = "0.1.0-draft";
/**
 * @lang zh-CN TypeScript 单文件 配置 schema 标识，配置声明 $schema 时必须匹配。
 * @lang en Identifier of the single-entry TypeScript configuration schema. An explicit $schema must match it.
 */
export const TSDOC_CONFIG_SCHEMA_ID = "https://mandolin.github.io/HIA-Documentation/schemas/tsdoc-config-0.1.0-draft.schema.json";

const relativePath = {
  type: "string",
  minLength: 1,
  not: {
    anyOf: [
      { pattern: "^(?:[A-Za-z]:|/|\\\\|[A-Za-z][A-Za-z0-9+.-]*:)" },
      { pattern: "(?:^|[\\\\/])\\.\\.(?:[\\\\/]|$)" }
    ]
  }
};

/**
 * @lang zh-CN 面向 单文件编译输入 的 JSON Schema 结构约束。运行器另做路径解析与选项组合校验。
 * @lang en JSON Schema structure for single-entry compilation inputs. The runner separately resolves paths and validates option combinations.
 */
export const TSDOC_CONFIG_JSON_SCHEMA = Object.freeze({
  $schema: "https://json-schema.org/draft/2020-12/schema",
  $id: TSDOC_CONFIG_SCHEMA_ID,
  title: "TSDoc Config",
  type: "object",
  additionalProperties: false,
  required: ["schemaVersion", "workspaceRoot", "outputDirectory", "inputs"],
  properties: {
    $schema: { const: TSDOC_CONFIG_SCHEMA_ID },
    schemaVersion: { const: TSDOC_CONFIG_SCHEMA_VERSION },
    workspaceRoot: relativePath,
    outputDirectory: relativePath,
    inputs: {
      type: "array",
      minItems: 1,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["kind", "path"],
        properties: {
          kind: { enum: ["typescript-entry"] },
          path: relativePath,
          artifactBasePath: relativePath
        }
      }
    },
    options: {
      type: "object",
      additionalProperties: false,
      properties: {
        emitDocSourceMap: { type: "boolean" },
        // <lang><zh-CN>默认关闭的同轮普通坐标证据；兼容性约束由 runner 做交叉校验。</zh-CN><en>Opt-in same-build ordinary-coordinate evidence; the runner checks cross-option constraints.</en></lang>
        emitCoordinateProfile: { type: "boolean" },
        ignoreConfig: { type: "boolean" },
        lib: {
          type: "array",
          minItems: 1,
          items: { type: "string", minLength: 1 }
        },
        module: { type: "string" },
        moduleResolution: { type: "string" },
        skipLibCheck: { type: "boolean" },
        sourcesContentPolicy: { enum: ["none", "reference", "embed"] },
        target: { type: "string" },
        types: {
          type: "array",
          minItems: 1,
          items: { type: "string", minLength: 1 }
        },
        writeResultManifest: { type: "boolean" }
      }
    },
    profileIds: {
      type: "array",
      minItems: 1,
      uniqueItems: true,
      items: { type: "string", pattern: "^[a-z0-9][a-z0-9._-]*$" }
    }
  }
});
