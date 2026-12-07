/**
 * API 基础配置
 *
 * 本项目当前使用占位数据，尚未接入真实后端。
 * 后续可接入 sibling Java 后端仓库：
 *   https://github.com/RenTao0524/pet-api
 *
 * 接入方式：
 * 1. 在 .env.development / .env.production 中配置 TARO_APP_API_BASE_URL
 * 2. 在该文件中读取 process.env.TARO_APP_API_BASE_URL 并导出
 * 3. 在页面/组件中引入 api 目录下的请求方法调用接口
 */

/**
 * API 基础地址占位符
 * 开发环境下默认使用空字符串，避免构建报错；
 * 真实接入时建议改为从环境变量读取：
 *   export const API_BASE_URL = process.env.TARO_APP_API_BASE_URL || ''
 */
export const API_BASE_URL: string = process.env.TARO_APP_API_BASE_URL || ''

/**
 * 后端 API 占位接口列表
 * 当前仅作结构展示，未发起真实请求
 */
export const API_ENDPOINTS = {
  PETS: '/api/pets',
  PET_DETAIL: (id: number | string) => `/api/pets/${id}`,
  USER_PROFILE: '/api/users/profile'
}
