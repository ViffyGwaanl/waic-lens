# WAIC Lens · 展馆与日程导航

> 🕹️ **在线体验**：<https://waic.papertok.ai/> ｜ ⭐ **开源仓库**：<https://github.com/ViffyGwaanl/waic-lens>

这是一个基于用户提供的 WAIC 2026 展馆平面图、963 家展商资料和项目内置论坛日程表制作的非官方交互式工具，界面采用可爱像素游戏风格。

## 本版的核心调整

- 175 场论坛从项目内的 `data/WAIC2026_论坛日程表（175场）.xlsx` 构建并随项目发布。
- 源工作表为 `完整175`；应用实际使用的结构化副本位于 `data/forums.js` 与 `data/forums.json`。
- 删除了根据论坛标题自动生成的“论坛介绍”“重点议题”和“建议问题”。
- 官方简介、组织单位、嘉宾、分议程和单场直达链接，只在 `data/official-forums.js` 中存在可核验的 WAIC 官方记录时显示。
- 没有官方记录的场次只展示 Excel 中的中英文名称、日期、时间、地点、场馆与赛道，不补写、不推测。
- 兴趣匹配和智能排程仍保留，但界面明确标注为工具计算，不属于官方论坛信息。

## 直接使用

在本目录运行：

```bash
python -m http.server 8080
```

然后打开 `http://localhost:8080`。也可部署到 GitHub Pages、Cloudflare Pages、Vercel 或任意静态服务器。

## 数据文件

- 展商：`data/exhibitors.js`，由 `WAIC2026_参展商信息扫描.xlsx` 整理。
- 论坛源表：`data/WAIC2026_论坛日程表（175场）.xlsx`。
- 论坛结构化数据：`data/forums.js`、`data/forums.json`。
- 官方论坛详情：`data/official-forums.js`；当前只接受可核验的 `worldaic.com.cn` 单场页面。
- 官方论坛列表入口：`https://www.worldaic.com.cn/forum`。

论坛源表 SHA-256：`09c204316959e496ca96829781f90beefc4406082bb567feb4b08ab4a99b6c8e`。

## 更新论坛日程

替换项目内 Excel 后运行：

```bash
python tools/build_forums_from_excel.py "data/WAIC2026_论坛日程表（175场）.xlsx" --js data/forums.js --json data/forums.json
```

脚本会校验 `完整175` 工作表是否仍包含 175 条记录，并重新生成应用数据。

## 增加官方详情

官方数据先写入 `data/official-forums.json`，再由构建脚本生成 `data/official-forums.js`。单条记录可按论坛 ID 或完整中文名作为键，支持字段：

```json
{
  "1": {
    "official_url": "https://www.worldaic.com.cn/...",
    "description": "官方页面中的简介",
    "organizers": ["官方组织单位"],
    "speakers": [{"name":"姓名","company":"单位","position":"职务"}],
    "agenda": [{"startTime":"14:00","endTime":"14:20","speechTheme":"官方议题","speechGuest":"嘉宾"}],
    "source_title": "官方页面标题",
    "verified_at": "2026-07-16"
  }
}
```

生成并校验：

```bash
python tools/validate_official_forums.py
python tools/build_official_forums.py
```

校验器会拒绝无法匹配本地论坛、缺少核验日期或不属于 `worldaic.com.cn` 的链接；构建脚本会更新前端使用的官方详情文件。

## 当前官方详情覆盖

当前打包版尚未写入无法稳定核验的逐场详情，因此官方详情覆盖为 **0 场**。这是有意的严格模式：宁可显示“官方详情暂未匹配”，也不把工具推测写成论坛事实。

## 主要功能

- 963 家展商全文搜索、行业筛选、收藏及展位定位。
- H1、H2、H3、西岸、张江海科厅、张江厅平面图缩放与拖动。
- H4、世博中心、张江微展台等区域的全量展位编码导航。
- 175 场本地论坛按日期、赛道、场馆和关键词筛选。
- 兴趣画像、个性化匹配、智能排程、冲突检测和 ICS 导出。
- PWA 离线缓存，包括论坛源表下载。

本工具不是大会官方产品；最新安排以 WAIC 官方网站和现场通知为准。

## 联系与社区

欢迎 Star 本仓库、提 Issue，或扫码交流：

| 个人微信（Gwaanl） | 公众号（书同文Suwin） | 微信交流群（WAIC Lens） |
| :---: | :---: | :---: |
| <img src="assets/qr/wechat-gwaanl.png" alt="个人微信 Gwaanl 二维码" width="200" /> | <img src="assets/qr/mp-suwin.jpg" alt="公众号 书同文Suwin 二维码" width="200" /> | <img src="assets/qr/group-waic-lens.png" alt="WAIC Lens 微信群二维码" width="200" /> |

群二维码 7 天内有效（2026-07-24 前）；过期后请加个人微信 **Gwaanl**，备注「WAIC」拉群。

## 开源许可

项目代码采用 [MIT License](LICENSE) 开源。项目内的大会名称、标识、展馆平面图及活动数据，其权利仍归各自权利人所有；详见 [DATA_POLICY.md](DATA_POLICY.md)。
