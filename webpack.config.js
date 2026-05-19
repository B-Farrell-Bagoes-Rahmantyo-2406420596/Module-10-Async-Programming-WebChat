const path = require('path');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const WasmPackPlugin = require('@wasm-tool/wasm-pack-plugin');

const distPath = path.resolve(__dirname, 'dist');

module.exports = {
  mode: 'development',
  devtool: 'eval-source-map',
  devServer: {
    port: 8000,
    hot: true,
  },
  entry: './bootstrap.js',
  output: {
    path: distPath,
    filename: 'yewchat.js',               
    webassemblyModuleFilename: 'yewchat_bg.wasm',
  },
  plugins: [
    new CopyWebpackPlugin({
      patterns: [
        {
          from: './static',
          to: distPath,
          globOptions: {
            ignore: ['**/yewchat.js'],     
          },
        },
      ],
    }),
    new WasmPackPlugin({
      crateDirectory: '.',
      outDir: './pkg',
      outName: 'yewchat_pkg',         
    }),
  ],
  experiments: {
    asyncWebAssembly: true,
  },
};
