import path from 'node:path';

import { CopyRspackPlugin, HtmlRspackPlugin } from '@rspack/core';

// The browsers the site is made for.
const targets = '>0.2%, not dead, not op_mini all';

export default {
  entry: './src/index.tsx',
  output: {
    path: path.resolve('build'),
    publicPath: '/',
    filename: 'static/js/[name].[contenthash:8].js',
    cssFilename: 'static/css/[name].[contenthash:8].css',
    assetModuleFilename: 'static/media/[name].[contenthash:8][ext]',
    clean: true,
  },
  resolve: { extensions: ['.tsx', '.ts', '.js'] },
  experiments: { css: true },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        loader: 'builtin:swc-loader',
        options: { jsc: { parser: { syntax: 'typescript', tsx: true } }, env: { targets } },
      },
      {
        test: /\.scss$/,
        type: 'css/auto',
        use: [
          { loader: 'builtin:lightningcss-loader', options: { targets: targets.split(', ') } },
          { loader: 'sass-loader', options: { sassOptions: { silenceDeprecations: ['import'] } } },
        ],
      },
      { test: /\.woff2?$/, type: 'asset/resource' },
    ],
  },
  plugins: [
    new HtmlRspackPlugin({ template: './public/index.html' }),
    new CopyRspackPlugin({ patterns: [{ from: 'public', globOptions: { ignore: ['**/index.html', '**/.DS_Store'] } }] }),
  ],
  devServer: { port: 3000, historyApiFallback: true },
};
