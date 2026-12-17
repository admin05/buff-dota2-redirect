# 网易 BUFF Dota 2 用户脚本

## 饰品 Liquipedia 链接

[安装饰品 Liquipedia 链接脚本](https://raw.githubusercontent.com/admin05/buff-dota2-redirect/refs/heads/main/buff-dota2-liquipedia.user.js)

在 BUFF 的 Dota 2 饰品详情页，脚本从页面的 Steam 市场链接或商品字段读取英文名，并在标题下方只显示一个 Liquipedia 入口。脚本内已核对的条目显示直达链接，其余显示「在 Liquipedia 搜索」。点开搜索链接后，Liquipedia 会先尝试按标题打开条目。取不到英文名时，搜索会使用 BUFF 的中文名。

例如，[纯金虚无隐世](https://buff.163.com/goods/904983?from=market#tab=selling) 会显示 **Golden Seclusions of the Void**，点击即可打开 [Liquipedia 饰品条目](https://liquipedia.net/dota2/Golden_Seclusions_of_the_Void)。

## 首页跳转到 Dota 2

访问 `https://buff.163.com/` 时，自动打开 Dota 2 在售页 `https://buff.163.com/market/dota2#tab=selling`。

[安装首页跳转脚本](https://raw.githubusercontent.com/admin05/buff-dota2-redirect/refs/heads/main/buff-dota2.user.js)

## 安装方式

在已启用 Tampermonkey 的浏览器中打开所需脚本的安装链接，然后在 Tampermonkey 的确认页面点击「安装」。两个脚本可以分别安装。

如果浏览器直接显示源码，可在 Tampermonkey 的「管理面板 → 实用工具 → 从 URL 导入」中粘贴安装链接。
