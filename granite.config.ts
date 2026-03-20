import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  appName: "find-festivals",
  brand: {
    displayName: "축제찾기", // 화면에 노출될 앱의 한글 이름으로 바꿔주세요.
    primaryColor: "#3182F6", // 화면에 노출될 앱의 기본 색상으로 바꿔주세요.
    icon: "https://static.toss.im/appsintoss/28353/019b998f-374e-4f5a-abee-5415c08973c6.png", // 화면에 노출될 앱의 아이콘 이미지 주소로 바꿔주세요.
  },
  web: {
    host: "192.168.45.207",
    port: 3000,
    commands: {
      dev: "next dev --port 3000",
      build: "next build",
    },
  },
  permissions: [],
  outdir: "dist",
});
