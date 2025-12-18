/**
 * PostCSS Transform to Matrix3D Plugin
 * 将 CSS transform 属性转换为 matrix3d
 */

const { transformToMatrix3d } = require('./lib/transform-converter');

/**
 * @type {import('postcss').PluginCreator}
 */
module.exports = (opts = {}) => {
  const options = {
    // 是否保留原始 transform 属性作为 fallback
    preserveOriginal: opts.preserveOriginal !== undefined ? opts.preserveOriginal : false,
    // 只转换特定的选择器
    only: opts.only || null,
    // 排除特定的选择器
    exclude: opts.exclude || null,
    ...opts
  };

  return {
    postcssPlugin: 'postcss-transform-to-matrix',

    Declaration(decl) {
      // 只处理 transform 属性
      if (decl.prop !== 'transform') {
        return;
      }

      // 检查选择器过滤规则
      const rule = decl.parent;
      if (options.only && !matchSelector(rule.selector, options.only)) {
        return;
      }
      if (options.exclude && matchSelector(rule.selector, options.exclude)) {
        return;
      }

      // 获取 transform 值
      const originalValue = decl.value;

      // 跳过已经是 matrix3d 的值
      if (originalValue.includes('matrix3d')) {
        return;
      }

      try {
        // 转换为 matrix3d
        const matrix3dValue = transformToMatrix3d(originalValue);

        if (matrix3dValue !== originalValue && matrix3dValue !== 'none') {
          if (options.preserveOriginal) {
            // 保留原始值，在后面添加 matrix3d
            decl.cloneAfter({
              prop: 'transform',
              value: matrix3dValue
            });
          } else {
            // 直接替换
            decl.value = matrix3dValue;
          }
        }
      } catch (error) {
        // 转换失败时保持原值
        console.warn(`Failed to convert transform: ${originalValue}`, error);
      }
    }
  };
};

module.exports.postcss = true;

/**
 * 检查选择器是否匹配规则
 */
function matchSelector(selector, pattern) {
  if (typeof pattern === 'string') {
    return selector.includes(pattern);
  }
  if (pattern instanceof RegExp) {
    return pattern.test(selector);
  }
  if (Array.isArray(pattern)) {
    return pattern.some(p => matchSelector(selector, p));
  }
  return false;
}
