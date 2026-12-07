# -*- coding: utf-8 -*-
"""把克隆首页里的官网链接全部映射到本项目可用页面。"""
import re, os

P = os.path.join(os.path.dirname(__file__), '..', 'public', 'index.html')
s = open(P, encoding='utf-8').read()

def map_href(href):
    # 保留本项目已有页面
    if href.startswith('/index.html') or href.startswith('/list.html') or href.startswith('/detail.html') or \
       href.startswith('/login.html') or href.startswith('/register.html') or href.startswith('/profile.html') or \
       href.startswith('/ai.html') or href.startswith('/search.html') or href.startswith('/favorite.html') or \
       href.startswith('/admin/') or href.startswith('/css/') or href.startswith('/js/') or href.startswith('/images/'):
        # detail.html?id= 保留；/car-detail/xxx 转详情
        return href
    if href.startswith('https://www.guazi.com/'):
        return map_href(href[len('https://www.guazi.com'):])
    # 卖车/估价
    if 'gujia' in href or 'sell' in href or 'maiche' in href:
        return '/login.html'
    # 车辆详情 -> 本项目详情（用第一辆车）
    if href.startswith('/car-detail/'):
        return '/detail.html?id=3'
    # 直卖/城市/列表/品牌/价格/级别筛选 -> 列表页
    if href.startswith('/zhimai/') or href.startswith('/dl/') or href.startswith('/tongchuan/') or \
       href.startswith('/bj/') or href.startswith('/sh/') or href.startswith('/sz/') or href.startswith('/gz/') or \
       re.match(r'^/[a-z]{2,}/$', href) or 'price' in href or 'level' in href:
        return '/list.html'
    # 问答/文章/关于/协议 -> 本项目 about 或首页
    if href.startswith('/question/') or href.startswith('/article/') or href.startswith('/wenzhang/') or \
       'aboutus' in href or 'xieyi' in href or 'yinsi' in href or 'yingye' in href:
        return '/about.html'
    # APP/快捷入口
    if href.startswith('/app/') or href == '/':
        return '/index.html'
    # 外链（国际站/备案/协议）-> 首页
    if href.startswith('http'):
        return '/index.html'
    # manifest/favicon -> 移除引用
    if 'manifest.json' in href or 'favicon' in href:
        return '#'
    return '/index.html'

# 使用回调替换 href="..."
new, count = re.subn(r'href="([^"]*)"', lambda m: 'href="' + map_href(m.group(1)) + '"', s)
print('replaced', count, 'hrefs')

# 移除 manifest link（避免 404）
new = re.sub(r'<link[^>]*manifest\.json[^>]*>', '', new)
# 移除按钮上残留的 data 外链
new = re.sub(r'data-href="https?://[^"]*"', '', new)

open(P, 'w', encoding='utf-8').write(new)
print('saved', P)
