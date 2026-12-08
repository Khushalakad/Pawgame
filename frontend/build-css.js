const { compile } = require('@tailwindcss/node');
const { Scanner } = require('@tailwindcss/oxide');
const fs = require('fs');
const path = require('path');

async function buildCSS() {
  const cssPath = path.resolve(__dirname, 'app/globals.css');
  const cssContent = fs.readFileSync(cssPath, 'utf8');
  const base = path.resolve(__dirname, 'app');

  const compiler = await compile(cssContent, {
    from: cssPath,
    base: base,
    onDependency: () => {},
    shouldRewriteUrls: true
  });

  const scanner = new Scanner({
    sources: [
      { base: path.resolve(__dirname, 'app'), pattern: '**/*.{js,jsx,ts,tsx}', negated: false },
      { base: path.resolve(__dirname, 'components'), pattern: '**/*.{js,jsx,ts,tsx}', negated: false },
      { base: path.resolve(__dirname, 'context'), pattern: '**/*.{js,jsx,ts,tsx}', negated: false },
      { base: path.resolve(__dirname, 'lib'), pattern: '**/*.{js,jsx,ts,tsx}', negated: false }
    ]
  });

  const candidates = scanner.scan();
  console.log(`Discovered ${candidates.length} candidate classes.`);
  const compiledCSS = compiler.build(candidates);
  console.log(`Generated CSS length: ${compiledCSS.length} bytes.`);
  
  fs.writeFileSync(path.resolve(__dirname, 'app/tailwind-built.css'), compiledCSS);
  console.log('Saved to app/tailwind-built.css');
}

buildCSS().catch(console.error);
