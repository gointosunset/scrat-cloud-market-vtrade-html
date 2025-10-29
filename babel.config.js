module.exports = {
  presets: [
    '@babel/preset-env',         // 转译现代 JavaScript
    '@babel/preset-react',       // 支持 JSX
    '@babel/preset-typescript'   // 支持 TypeScript
  ],
  plugins: [
    [
      'import',
      {
        libraryName: 'antd',
        libraryDirectory: 'es',
        style: true // true 表示引入 less 文件，按需加载样式
      },
    ],
    '@babel/plugin-transform-runtime'
  ]
};
