import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  // 앱인토스 콘솔에 등록할 appName과 정확히 똑같이 맞춰 주세요 (등록 후 변경 불가)
  appName: "piggycycle",
  webView: {},
  permissions: [],
  webBundleDir: "public",
});
