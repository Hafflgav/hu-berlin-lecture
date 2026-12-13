// Renders the target model of block 3 as SVG, with the elements that block 3 adds in blue.
// Usage: node render-bpmn.mjs <out dir>
import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const workshop = fileURLToPath(new URL('../..', import.meta.url));
const [outDir] = process.argv.slice(2);
const BLUE = '#335DE5';

const models = [
  {
    src: 'solutions/block-3/src/main/resources/process/business-trip.bpmn', out: 'model-block-3.svg',
    highlight: ['BoundaryEvent_NoHotel', 'EndEvent_TripCancelled', 'Flow_NoHotelToCancelled'],
  },
];

// Colours go into the diagram interchange (the bpmn.io colour extension), so the exported SVG keeps them.
function colour(xml, ids) {
  if (!ids.length) return xml;
  xml = xml.replace('<bpmn:definitions ', '<bpmn:definitions xmlns:bioc="http://bpmn.io/schema/bpmn/biocolor/1.0" ');
  for (const id of ids) {
    xml = xml.replace(new RegExp(`(<bpmndi:BPMN(?:Shape|Edge) [^>]*bpmnElement="${id}")`), `$1 bioc:stroke="${BLUE}"`);
  }
  return xml;
}

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent('<div id="canvas" style="width:1400px;height:800px"></div>');
await page.addScriptTag({ path: require.resolve('bpmn-js/dist/bpmn-viewer.production.min.js') });
for (const model of models) {
  const xml = colour(readFileSync(`${workshop}/${model.src}`, 'utf8'), model.highlight);
  const svg = await page.evaluate(async (xml) => {
    document.getElementById('canvas').innerHTML = '';
    const viewer = new window.BpmnJS({ container: '#canvas' });
    await viewer.importXML(xml);
    return (await viewer.saveSVG()).svg;
  }, xml);
  writeFileSync(`${outDir}/${model.out}`, svg);
  console.log('  wrote', `${outDir}/${model.out}`);
}
await browser.close();
