// 사용법: (이 폴더에서) npm i pretendard 후 dist/web/static/woff2 의 Pretendard-{Regular,Medium,SemiBold,Bold,ExtraBold}.woff2 를 fonts/ 에 복사
//        node build.js  →  ../resume.pdf
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'cv.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(__dirname, '..', 'resume.pdf'), format: 'A4', preferCSSPageSize: true, printBackground: true });
  await b.close();
})();
