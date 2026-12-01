import {
  TSDOC_INPUT_KINDS,
  TSDOC_OUTPUT_KINDS,
  TSDOC_RUNNER_VERSION,
  runTsDoc,
  runTsDocProject
} from "@hia-doc/tsdoc-runner";

/**
 * @lang zh-CN TypeScript 单文件编译文档 的固定 SDK 草案描述符。
 * @lang en Fixed draft SDK descriptor for single-entry TypeScript compilation documentation.
 * @property {string} contract <lang><zh-CN>生产器描述符的契约名。</zh-CN><en>Descriptor contract name.</en></lang>
 * @property {string} contractVersion <lang><zh-CN>描述符的精确草案版本 0.1.0-draft。</zh-CN><en>Exact descriptor draft version 0.1.0-draft.</en></lang>
 * @property {string} id <lang><zh-CN>宿主用于引用此生产器的标识。</zh-CN><en>Identifier used by the host to refer to this producer.</en></lang>
 * @property {string} version <lang><zh-CN>运行器版本，随生产结果记录。</zh-CN><en>Runner version recorded in production results.</en></lang>
 * @property {string} displayName <lang><zh-CN>供宿主显示的生产器名称。</zh-CN><en>Producer name for host display.</en></lang>
 * @property {string[]} inputKinds <lang><zh-CN>旧运行器声明的 typescript-entry 输入种类。</zh-CN><en>Legacy runner kinds for typescript-entry inputs.</en></lang>
 * @property {string[]} outputKinds <lang><zh-CN>编译及文档化可产出的种类，坐标侧载需要显式启用。</zh-CN><en>Compilation and documentation artifact kinds, with the coordinate sidecar available by explicit opt-in.</en></lang>
 * @property {object} capabilities <lang><zh-CN>支持源码关联。增量和监视构建均关闭。</zh-CN><en>Source linkage is supported. Incremental and watch builds are disabled.</en></lang>
 */
export const tsdocProducerDescriptor = Object.freeze({
  contract: "documentation-producer",
  contractVersion: "0.1.0-draft",
  id: "tsdoc",
  version: TSDOC_RUNNER_VERSION,
  displayName: "TSDoc",
  inputKinds: [...TSDOC_INPUT_KINDS],
  outputKinds: [...TSDOC_OUTPUT_KINDS],
  capabilities: {
    sourceLinkage: true,
    incremental: false,
    watch: false
  }
});

/**
 * @lang zh-CN 由 SDK 宿主调用的 TypeScript 单文件编译文档 入口，直接委托同一个独立运行器。
 * @lang en single-entry TypeScript compilation documentation entry point for SDK hosts. Delegates directly to the same standalone runner.
 */
export const tsdocProducer = Object.freeze({
  descriptor: tsdocProducerDescriptor,
  /**
   * @lang zh-CN 委托同一 TypeScript 运行器处理宿主请求。
   * @lang en Delegates the host request to the same TypeScript runner.
   * @param {object} request <lang><zh-CN>运行器请求，可由显式项目输入选择项目模式。</zh-CN><en>Runner request. An explicit project input selects project mode.</en></lang>
   * @param {object} [context] <lang><zh-CN>可选进度回调和中止信号。</zh-CN><en>Optional progress callback and abort signal.</en></lang>
   * @returns {Promise<object>} <lang><zh-CN>旧编译或项目生产结果。</zh-CN><en>Legacy compilation or project result.</en></lang>
   */
  produce(request, context = {}) {
    return runTsDoc(request, context);
  }
});

export default tsdocProducer;

/** @lang zh-CN 已确认SDK1.0描述，声明项目语义输出；旧描述身份保持不变。 @lang en Confirmed SDK 1.0 descriptor for project semantics, preserving the original descriptor identity. */
export const tsdocProjectProducerDescriptor=Object.freeze({
  contract:"documentation-producer",contractVersion:"1.0.0",id:"tsdoc-project",version:TSDOC_RUNNER_VERSION,displayName:"TypeScript Project Documentation",
  inputKinds:["typescript-project"],outputKinds:["tsdoc-extraction","ts-jsdoc-bridge","hia-document","doc-source-map"],capabilities:{sourceLinkage:true,incremental:false,watch:false}
});

/** @lang zh-CN 薄项目适配器，编排与独立CLI使用同一运行器，不维护第二套提取逻辑。 @lang en Thin project adapter using the same runner as the standalone CLI without maintaining another extractor. */
export const tsdocProjectProducer=Object.freeze({
  descriptor:tsdocProjectProducerDescriptor,
  /**
   * @lang zh-CN 在宿主明确授权的范围执行通用项目抽取。
   * @lang en Execute generic project extraction within the host's explicit authority.
   * @param {object} request - SDK标准请求。 Standard SDK request.
   * @param {object} [context] - 宿主进度和信号。 Host progress and signal.
   * @returns {Promise<object>} SDK1.0结果。 SDK 1.0 result.
   */
  produce(request,context={}) {return runTsDocProject(request,context);}
});
