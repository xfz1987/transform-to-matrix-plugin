/**
 * Transform to Matrix3D Converter
 * 将 CSS transform 函数转换为 matrix3d
 */

/**
 * 矩阵乘法
 */
function multiplyMatrices(a, b) {
  const result = new Array(16).fill(0);
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      for (let k = 0; k < 4; k++) {
        result[i * 4 + j] += a[i * 4 + k] * b[k * 4 + j];
      }
    }
  }
  return result;
}

/**
 * 角度转弧度
 */
function degToRad(deg) {
  return (deg * Math.PI) / 180;
}

/**
 * 单位转换为像素值
 */
function parseValue(value) {
  if (typeof value === 'number') return value;
  const num = parseFloat(value);
  return isNaN(num) ? 0 : num;
}

/**
 * translate3d 转 matrix3d
 */
function translateToMatrix(x = 0, y = 0, z = 0) {
  return [
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    parseValue(x), parseValue(y), parseValue(z), 1
  ];
}

/**
 * scale3d 转 matrix3d
 */
function scaleToMatrix(x = 1, y = 1, z = 1) {
  return [
    parseValue(x), 0, 0, 0,
    0, parseValue(y), 0, 0,
    0, 0, parseValue(z), 0,
    0, 0, 0, 1
  ];
}

/**
 * rotateX 转 matrix3d
 */
function rotateXToMatrix(angle) {
  const rad = degToRad(parseValue(angle));
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return [
    1, 0, 0, 0,
    0, cos, sin, 0,
    0, -sin, cos, 0,
    0, 0, 0, 1
  ];
}

/**
 * rotateY 转 matrix3d
 */
function rotateYToMatrix(angle) {
  const rad = degToRad(parseValue(angle));
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return [
    cos, 0, -sin, 0,
    0, 1, 0, 0,
    sin, 0, cos, 0,
    0, 0, 0, 1
  ];
}

/**
 * rotateZ (或 rotate) 转 matrix3d
 */
function rotateZToMatrix(angle) {
  const rad = degToRad(parseValue(angle));
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return [
    cos, sin, 0, 0,
    -sin, cos, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1
  ];
}

/**
 * rotate3d 转 matrix3d
 */
function rotate3dToMatrix(x, y, z, angle) {
  const rad = degToRad(parseValue(angle));
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const oneMinusCos = 1 - cos;

  const nx = parseValue(x);
  const ny = parseValue(y);
  const nz = parseValue(z);

  const len = Math.sqrt(nx * nx + ny * ny + nz * nz);
  if (len === 0) return identityMatrix();

  const ux = nx / len;
  const uy = ny / len;
  const uz = nz / len;

  return [
    cos + ux * ux * oneMinusCos,
    ux * uy * oneMinusCos + uz * sin,
    ux * uz * oneMinusCos - uy * sin,
    0,
    uy * ux * oneMinusCos - uz * sin,
    cos + uy * uy * oneMinusCos,
    uy * uz * oneMinusCos + ux * sin,
    0,
    uz * ux * oneMinusCos + uy * sin,
    uz * uy * oneMinusCos - ux * sin,
    cos + uz * uz * oneMinusCos,
    0,
    0, 0, 0, 1
  ];
}

/**
 * skewX 转 matrix3d
 */
function skewXToMatrix(angle) {
  const rad = degToRad(parseValue(angle));
  const tan = Math.tan(rad);
  return [
    1, 0, 0, 0,
    tan, 1, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1
  ];
}

/**
 * skewY 转 matrix3d
 */
function skewYToMatrix(angle) {
  const rad = degToRad(parseValue(angle));
  const tan = Math.tan(rad);
  return [
    1, tan, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1
  ];
}

/**
 * perspective 转 matrix3d
 */
function perspectiveToMatrix(distance) {
  const d = parseValue(distance);
  if (d === 0) return identityMatrix();
  return [
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, -1/d,
    0, 0, 0, 1
  ];
}

/**
 * 单位矩阵
 */
function identityMatrix() {
  return [
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1
  ];
}

/**
 * 解析 transform 函数
 */
function parseTransformFunction(fn, args) {
  const values = args.split(',').map(v => v.trim());

  switch (fn.toLowerCase()) {
    case 'translate':
      return translateToMatrix(values[0], values[1] || '0', 0);
    case 'translatex':
      return translateToMatrix(values[0], 0, 0);
    case 'translatey':
      return translateToMatrix(0, values[0], 0);
    case 'translatez':
      return translateToMatrix(0, 0, values[0]);
    case 'translate3d':
      return translateToMatrix(values[0], values[1], values[2]);

    case 'scale':
      return scaleToMatrix(values[0], values[1] || values[0], 1);
    case 'scalex':
      return scaleToMatrix(values[0], 1, 1);
    case 'scaley':
      return scaleToMatrix(1, values[0], 1);
    case 'scalez':
      return scaleToMatrix(1, 1, values[0]);
    case 'scale3d':
      return scaleToMatrix(values[0], values[1], values[2]);

    case 'rotate':
    case 'rotatez':
      return rotateZToMatrix(values[0]);
    case 'rotatex':
      return rotateXToMatrix(values[0]);
    case 'rotatey':
      return rotateYToMatrix(values[0]);
    case 'rotate3d':
      return rotate3dToMatrix(values[0], values[1], values[2], values[3]);

    case 'skew':
      const skewX = skewXToMatrix(values[0]);
      const skewY = skewYToMatrix(values[1] || '0');
      return multiplyMatrices(skewX, skewY);
    case 'skewx':
      return skewXToMatrix(values[0]);
    case 'skewy':
      return skewYToMatrix(values[0]);

    case 'perspective':
      return perspectiveToMatrix(values[0]);

    case 'matrix':
      // 2D matrix 转 3D matrix
      const [a, b, c, d, e, f] = values.map(parseValue);
      return [
        a, b, 0, 0,
        c, d, 0, 0,
        0, 0, 1, 0,
        e, f, 0, 1
      ];

    case 'matrix3d':
      return values.map(parseValue);

    default:
      return identityMatrix();
  }
}

/**
 * 转换 transform 值为 matrix3d
 */
function transformToMatrix3d(transformValue) {
  if (!transformValue || transformValue === 'none') {
    return 'none';
  }

  // 解析所有 transform 函数
  const functionRegex = /(\w+)\(([^)]+)\)/g;
  const functions = [];
  let match;

  while ((match = functionRegex.exec(transformValue)) !== null) {
    functions.push({
      name: match[1],
      args: match[2]
    });
  }

  if (functions.length === 0) {
    return transformValue;
  }

  // 将所有函数转换为矩阵并相乘
  let resultMatrix = identityMatrix();

  for (const fn of functions) {
    const matrix = parseTransformFunction(fn.name, fn.args);
    resultMatrix = multiplyMatrices(resultMatrix, matrix);
  }

  // 格式化输出
  const formatted = resultMatrix.map(v => {
    // 保留6位小数，去除尾部的0
    const rounded = Math.round(v * 1000000) / 1000000;
    return rounded;
  }).join(', ');

  return `matrix3d(${formatted})`;
}

module.exports = {
  transformToMatrix3d,
  parseTransformFunction,
  multiplyMatrices
};
