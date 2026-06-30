# Naples Promise 部署说明

这个版本使用 Cloudflare Pages + Pages Functions + KV。

- 网页文件：`index.html`
- 背景图片：`naples-background.png`
- 查询核销状态接口：`functions/api/status.js`
- 确认核销接口：`functions/api/redeem.js`

## 你需要准备

1. 一个 Cloudflare 账号：https://dash.cloudflare.com/
2. 一个 GitHub 账号，用来放这个项目代码。

## 第一步：上传到 GitHub

把当前文件夹 `E:\Naples` 上传到一个新的 GitHub 仓库。

仓库里至少要包含：

```text
index.html
naples-background.png
functions/api/status.js
functions/api/redeem.js
```

`网页背景图.png` 可以不上传，网页实际使用的是 `naples-background.png`。

## 第二步：创建 Cloudflare KV

1. 打开 Cloudflare Dashboard。
2. 进入 Workers & Pages。
3. 找到 KV，创建一个 namespace。
4. 名字可以叫：`naples-gift-kv`

## 第三步：创建 Pages 项目

1. 进入 Workers & Pages。
2. 选择 Pages。
3. 选择 Connect to Git。
4. 选择你刚创建的 GitHub 仓库。
5. 构建设置：
   - Framework preset：None
   - Build command：留空
   - Build output directory：`/`
6. 点击部署。

## 第四步：绑定 KV

进入刚创建的 Pages 项目：

1. Settings
2. Bindings
3. Add
4. KV namespace
5. 添加绑定：
   - Variable name：`NAPLES_KV`
   - KV namespace：选择刚才创建的 `naples-gift-kv`

注意：变量名必须是 `NAPLES_KV`，否则接口读不到核销状态。

## 第五步：设置核销密码

进入刚创建的 Pages 项目：

1. Settings
2. Variables and Secrets
3. 添加变量：
   - Variable name：`REDEEM_PASSWORD`
   - Value：填写你想设置的核销密码

设置完后，重新部署一次项目。

## 第六步：测试

打开 Cloudflare Pages 给你的网址。

1. 第一次打开：应该看到输入核销密码的界面。
2. 输入错误密码：应该提示密码不正确。
3. 输入正确密码：应该显示已核销。
4. 换一台手机、换一个浏览器、或无痕窗口再次打开：应该直接显示已核销。

## 重新变成未核销

如果你以后想重置状态：

1. 进入 Cloudflare KV。
2. 打开 `naples-gift-kv`。
3. 删除 key：`naples-gift-redeemed`

删除后，网页会重新显示密码输入框。
