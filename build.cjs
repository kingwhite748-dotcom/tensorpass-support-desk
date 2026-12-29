const path = require('node:path');
const fs = require('node:fs');
const webpack = require('webpack');
if (fs.existsSync('.env.local')) process.loadEnvFile('.env.local');
webpack({
  mode: 'production', entry: { app: './index.jsx', callback: './callback.js' },
  output: { path: path.join(__dirname, 'dist'), filename: '[name].js', publicPath: '/', clean: true },
  experiments: { css: true },
  module: { rules: [{ test: /\.jsx$/, exclude: /node_modules/, use: path.join(__dirname, 'webpack-loader.cjs') }] },
  resolve: { extensions: ['.jsx', '.js', '.json'] },
  plugins: [new webpack.DefinePlugin({ 'process.env.TENSORPASS_SITE_KEY': JSON.stringify(process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY || '') })],
  performance: { hints: false }
}, (error, stats) => {
  if (error || stats.hasErrors()) { console.error(error || stats.toString({ errors: true, warnings: false })); process.exitCode = 1; return; }
  fs.copyFileSync('favicon.svg', 'dist/favicon.svg');
  fs.writeFileSync('dist/index.html', '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><title>Support Desk | AI Connect</title><link rel="stylesheet" href="/app.css"></head><body><div id="root"></div><script defer src="/app.js"></script></body></html>');
  fs.writeFileSync('dist/callback.html', '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Signing in</title></head><body><p>Finishing sign in…</p><script defer src="/callback.js"></script></body></html>');
  console.log('Build completed.');
});

