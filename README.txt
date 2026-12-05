========================================
每日新开传奇 · 静态站程序（18183cq.github.io）
========================================

一、文件说明（全部平铺在同一目录，不需要建任何子文件夹）

  index.html            首页
  jinri-xinkai.html     今日新开（开区表）
  banben.html           版本大全（栏目页）
  gonglue.html          攻略秘籍（栏目页）
  zixun.html            开区资讯（栏目页）
  wenda.html            游戏问答
  links.html            友情链接
  about.html            关于本站
  404.html              404 页面
  style.css             全站样式（改配色只改这一个文件）
  app.js               小脚本（回到顶部、开区日期自动顺延）
  sitemap.xml           站点地图
  robots.txt            蜘蛛规则

  另有 34 篇文章页，文件名形如 chuanqi-xxx.html / banben-xxx.html /
  xinkai-xxx.html / wenda-xxx.html，全部与 index.html 同级。


二、上传到 GitHub Pages（三步）

  1. 在 GitHub 新建仓库，仓库名必须是：18183cq.github.io
     （必须是这个名字，否则访问地址不是 https://18183cq.github.io）

  2. 把本目录里的【所有文件】拖到仓库根目录上传，不要放进任何子文件夹。
     注意 404.html、robots.txt、sitemap.xml 也要上传。

  3. 进入仓库 Settings → Pages：
     Source 选 “Deploy from a branch”，Branch 选 main，目录选 / (root)，保存。
     等 1～3 分钟，访问 https://18183cq.github.io 即可打开。

  以后更新内容：直接覆盖上传同名文件即可，GitHub 会自动重新发布。


三、内容怎么改

  1. 改开区表
     打开 index.html 或 jinri-xinkai.html，搜索 “table class="kq"”，
     每一行 <tr> 对应一个区服，改区服名、版本、时间、状态即可。
     日期那一列写成 <span data-day="0">今日 12-05</span>，
     data-day="0" 是今天、"1" 是明天、"2" 是后天，页面打开时会自动
     按访客当天日期显示，不用天天手动改日期。

  2. 改文章
     每篇文章是独立 HTML。复制任意一个文章页改名，再改里面的
     <title>、description、keywords、<h1> 和正文即可。
     新文章记得三处同步：
       - 在 gonglue.html / banben.html / zixun.html / wenda.html 里加入口
       - 在 sitemap.xml 里加一条 <url>
       - 在相关文章里互相加一个链接

  3. 改联系方式
     全站搜索 768650807 全部替换成你的新 QQ 即可（页头、页脚、文章侧栏）。

  4. 改友情链接
     搜索 17173sf、cqfbz、hcqsf、zhaofuwz，按现有格式替换名称和网址。

  5. 改备案号
     全站搜索 豫ICP备2024046820号 替换即可（每页页脚一处）。

  6. 改主色
     打开 style.css，最上面 :root 里的 --gold、--orange 两个色值改掉，
     整站配色一起变。


四、已做好的 SEO 设置

  · 每页独立 TDK（title / keywords / description），无重复
  · 每页唯一 H1，正文用 H2/H3 分层，语义标签 header/nav/main/article/aside/footer
  · canonical 全部指向 https://18183cq.github.io/xxx.html
  · 结构化数据：首页 WebSite、文章页 Article + BreadcrumbList、问答页 FAQPage
  · 面包屑导航 + 相关阅读 + 侧栏热门，形成站内互链
  · 纯静态 HTML，无数据库、无后端，首屏无外部字体和图片请求，打开快
  · sitemap.xml + robots.txt（已放行 Baiduspider 与 360Spider）
  · 移动端自适应，viewport 已配置
  · 全站内链锚文本多样化，核心词“每日新开传奇”分布在首页标题、
    H1、栏目页与正文自然位置，不堆砌


五、上线后建议做的三件事

  1. 百度搜索资源平台 → 添加站点 18183cq.github.io → 验证 →
     提交 sitemap：https://18183cq.github.io/sitemap.xml
  2. 360 站长平台 → 同样添加站点并提交 sitemap
  3. 前两周每天手动提交几篇新文章的 URL（普通收录 → 手动提交），
     同时保持每天更新 2～3 篇，收录速度会明显快一些。

  提示：GitHub Pages 在国内访问速度一般，且不备案的境外主机无法使用
  国内 CDN。如果后续要长期做排名，建议换成国内已备案的虚拟主机或
  宝塔面板服务器，把这套文件原样上传到网站根目录即可，无需改代码。


六、说明

  本站为传奇玩法资讯与攻略内容站，不提供任何游戏程序下载，
  不参与游戏运营。页面中的版本名、地图名、装备名均为玩家通用叫法。

  站长QQ：768650807