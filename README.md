# LSwithyou 进阶群成员站 v2（`club.liangshuang.me`）

与个人站 `liangshuang.me` 共享同一套视觉协议（见 `ShuangOS/03_Projects/Sites_Sister_Protocol/DESIGN_SYSTEM.md`）：
- **签名主题色**：方案 B · 清冽松石青（白昼 `#0D8A7E` / 深夜 `#2CD4BF`），搭配暖米纸白 `#F6F4EF` 与暖炭黑 `#0E0E0D`
- **4 页极简骨架**：首页 `/`、深夜圆桌 `/roundtables/`、爽爽手记 `/notes/`、活人花名册 `/members/`
- **纯静态零构建依赖**：自带 `CNAME` 与 `.nojekyll`，无需 `node_modules`，整包推送至 `LSwithyou2026/lswithyou-club` 的 `main` 即可上线。

## 本地预览

```bash
cd /Users/liangshuang/Desktop/lswithyou-club-v2
python3 -m http.server 4321
```
然后在浏览器打开 `http://localhost:4321/`。

## 后续怎么填写真实内容（零改布局代码）

- **新增深夜圆桌切片 / 场次时间轴**：编辑 `data/roundtables.js`
- **新增爽爽手记 / Build in Public**：编辑 `data/notes.js`
- **新增脱敏成员卡片**：编辑 `data/members.js`
- **放上真实微信二维码图片**：放至 `assets/wechat-qr.png` 并在 `assets/ticket.js` 弹窗中引用即可。
