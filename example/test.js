/**
 * PostCSS Transform to Matrix3D Plugin 测试示例
 */

const fs = require('fs');
const path = require('path');
const postcss = require('postcss');
const transformToMatrixPlugin = require('../index.js');

// 读取输入 CSS
const inputCss = fs.readFileSync(
  path.join(__dirname, 'input.css'),
  'utf-8'
);

console.log('=== 测试 1: 基础转换 (直接替换) ===\n');

postcss([transformToMatrixPlugin()])
  .process(inputCss, { from: 'input.css', to: 'output.css' })
  .then(result => {
    console.log(result.css);
    fs.writeFileSync(
      path.join(__dirname, 'output.css'),
      result.css
    );
    console.log('\n✓ 输出已保存到 example/output.css\n');
  })
  .then(() => {
    console.log('=== 测试 2: 保留原始值 (preserveOriginal: true) ===\n');

    return postcss([
      transformToMatrixPlugin({ preserveOriginal: true })
    ])
      .process(inputCss, { from: 'input.css', to: 'output-preserved.css' })
      .then(result => {
        console.log(result.css);
        fs.writeFileSync(
          path.join(__dirname, 'output-preserved.css'),
          result.css
        );
        console.log('\n✓ 输出已保存到 example/output-preserved.css\n');
      });
  })
  .then(() => {
    console.log('=== 测试 3: 选择器过滤 (only: ".combined") ===\n');

    return postcss([
      transformToMatrixPlugin({ only: '.combined' })
    ])
      .process(inputCss, { from: 'input.css', to: 'output-filtered.css' })
      .then(result => {
        console.log(result.css);
        fs.writeFileSync(
          path.join(__dirname, 'output-filtered.css'),
          result.css
        );
        console.log('\n✓ 输出已保存到 example/output-filtered.css\n');
      });
  })
  .catch(error => {
    console.error('Error:', error);
  });
