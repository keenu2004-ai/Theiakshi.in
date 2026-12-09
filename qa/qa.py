import os, re, json, base64, collections
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH','/opt/pw-browsers')
from playwright.sync_api import sync_playwright
B='http://localhost:4173'; DIST=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','dist'))
PNG=base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==')
AXE=open(os.path.join(os.path.dirname(__file__),'..','node_modules','axe-core','axe.min.js')).read()
pages=sorted(re.findall(r'<loc>https://theiakshi.com([^<]*)</loc>',open(DIST+'/sitemap.xml').read()))
pset=set(p.rstrip('/') or '/' for p in pages)
R=collections.defaultdict(list)
def ctx_new(b,**kw):
    c=b.new_context(**kw)
    def route(r):
        u=r.request.url
        if u.startswith(B): return r.continue_()
        if 'theiakshi.com/wp-content' in u: return r.fulfill(status=200,content_type='image/png',body=PNG)
        return r.abort()
    c.route('**/*',route)
    c.add_init_script("window.__opened=[];window.open=function(u){window.__opened.push(String(u));return null}")
    return c
def settle(pg,ms=500): pg.wait_for_load_state('load'); pg.wait_for_timeout(ms)
with sync_playwright() as p:
    b=p.chromium.launch()
    # ---- 1. every page: console errors, structure, seo, links
    c=ctx_new(b,viewport={'width':1280,'height':800}); pg=c.new_page()
    errs=[]; pg.on('console',lambda m: errs.append(m.text[:140]) if m.type=='error' else None); pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)[:140]))
    titles={}; links=set(); 
    for path in pages:
        errs.clear(); pg.goto(B+path); settle(pg,250)
        d=pg.evaluate('''()=>{const hs=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h=>+h.tagName[1]);let skip=0,prev=0;hs.forEach(l=>{if(prev&&l-prev>1)skip++;prev=l});
          return {h1:document.querySelectorAll('h1').length,skip,main:document.querySelectorAll('main').length,
          noalt:[...document.images].filter(i=>!i.hasAttribute('alt')).length,title:document.title,
          desc:(document.querySelector('meta[name=description]')||{}).content||'',canon:(document.querySelector('link[rel=canonical]')||{}).href||'',
          og:!!document.querySelector('meta[property="og:title"]'),ld:document.querySelectorAll('script[type="application/ld+json"]').length,
          hrefs:[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')),emptyBtn:[...document.querySelectorAll('button,a')].filter(e=>!(e.textContent.trim()||e.getAttribute('aria-label'))&&!e.closest('[aria-hidden="true"]')).length}}''')
        if errs: R['console errors'].append((path,errs[:2]))
        if d['h1']!=1: R['h1 count!=1'].append((path,d['h1']))
        if d['skip']: R['heading level skip'].append(path)
        if d['main']!=1: R['main landmarks'].append((path,d['main']))
        if d['noalt']: R['img without alt'].append((path,d['noalt']))
        if d['emptyBtn']: R['links/buttons with no name'].append((path,d['emptyBtn']))
        if not d['desc'] or len(d['desc'])>165: R['description missing/long'].append((path,len(d['desc'])))
        if len(d['title'])>65: R['title long'].append((path,len(d['title'])))
        if not d['canon'].endswith(path if path!='/' else '/'): R['canonical mismatch'].append((path,d['canon']))
        if not d['og']: R['og missing'].append(path)
        titles.setdefault(d['title'],[]).append(path)
        for h in d['hrefs']:
            if h.startswith('/') and not h.startswith('//'): links.add((path,re.split(r'[?#]',h)[0].rstrip('/') or '/'))
    R['duplicate titles']=[(t,v) for t,v in titles.items() if len(v)>1]
    R['broken internal links']=sorted({(a,l) for a,l in links if l not in pset})
    print('PAGES tested:',len(pages),'| internal link refs checked:',len(links))
    # 404
    r=pg.goto(B+'/nope'); settle(pg,200); print('404 status:',r.status,'| h1:',pg.inner_text('h1'),'| noindex:',pg.locator('meta[name=robots]').count()==1)
    # ---- 2. overflow at 4 widths
    ov=[]
    sample=['/','/products','/products/life-science/plant-growth-chambers/plant-growth-chamber','/products/industrial/videoscopes/g-series-portable-industrial-borescope','/contact','/about','/services','/brands/yateks','/applications/metal-testing']
    for w in (375,768,1024,1440):
        pg.set_viewport_size({'width':w,'height':900})
        for s in sample:
            pg.goto(B+s); settle(pg,200)
            sw=pg.evaluate('document.documentElement.scrollWidth')
            if sw>w+1: ov.append((w,s,sw))
    R['horizontal overflow']=ov
    # ---- 3. functional
    pg.set_viewport_size({'width':1280,'height':800}); F=[]
    pg.goto(B+'/'); settle(pg,400); pg.keyboard.press('Tab'); F.append(('skip link first focus', 'Skip to content' in pg.evaluate('document.activeElement.textContent')))
    pg.get_by_role('button',name=re.compile('^Products')).click(); pg.wait_for_timeout(500); F.append(('mega menu opens',pg.locator('#mega').is_visible()))
    pg.keyboard.press('Escape'); pg.wait_for_timeout(500); F.append(('mega menu Esc closes',pg.locator('#mega').count()==0))
    pg.get_by_role('button',name=re.compile('^Products')).click(); pg.wait_for_timeout(400); pg.locator('#mega').get_by_role('link',name='Plant growth chambers').click(); pg.wait_for_timeout(900)
    F.append(('mega link navigates',pg.url.endswith('/products/life-science/plant-growth-chambers') and pg.locator('h1').inner_text()=='Plant Growth Chambers'))
    pg.screenshot(path='/tmp/shots/category.png')
    pg.goto(B+'/products'); settle(pg,400)
    cnt=lambda: pg.locator('[aria-live=polite] p').first.inner_text()
    total=cnt(); F.append(('catalogue total',total))
    pg.get_by_placeholder(re.compile('Search')).fill('plant'); pg.wait_for_timeout(300); F.append(('search "plant"',cnt())); F.append(('search syncs to URL','q=plant' in pg.url))
    pg.get_by_role('button',name=re.compile('Clear filters')).click(); pg.wait_for_timeout(300); F.append(('clear filters',cnt()==total))
    pg.get_by_label('Manufacturer').select_option('yateks'); pg.wait_for_timeout(300); F.append(('filter Yateks',cnt()))
    pg.get_by_label('Manufacturer').select_option(''); pg.get_by_label('Application').select_option('metal-testing'); pg.wait_for_timeout(300); F.append(('filter metal-testing',cnt()))
    pg.get_by_label('Application').select_option(''); pg.get_by_placeholder(re.compile('Search')).fill('zzzz'); pg.wait_for_timeout(300); F.append(('empty state shown',pg.get_by_text('No products match').count()==1))
    pg.goto(B+'/products?q=hardness'); settle(pg,400); F.append(('deep-link ?q=hardness',cnt()))
    pend=0; full=0
    for pa in [x for x in pages if x.count('/')==4 and x.startswith('/products/')]:
        pg.goto(B+pa); settle(pg,50); (pend:=pend+1) if pg.get_by_text('not yet published').count() else (full:=full+1)
    F.append(('product pages: full / pending-notice',f'{full} / {pend}'))
    # contact form
    pg.goto(B+'/contact'); settle(pg,400)
    pg.get_by_role('button',name='Send via WhatsApp').click(); pg.wait_for_timeout(200)
    F.append(('empty submit shows 3 errors',all(pg.get_by_text(t).count()>=1 for t in ('Please enter your name.','Please give a phone number or an email address.','Please tell us what you need.'))))
    pg.locator('input[name=name]').fill('Test User'); pg.locator('input[name=email]').fill('bad@'); pg.locator('textarea').fill('Need a quote'); pg.get_by_role('button',name='Send via WhatsApp').click(); pg.wait_for_timeout(200)
    F.append(('bad email rejected',pg.get_by_text('Enter a complete email address.').count()==1 and pg.evaluate('window.__opened.length')==0))
    pg.locator('input[name=email]').fill(''); pg.locator('input[name=phone]').fill('9999999999'); pg.get_by_role('button',name='Send via WhatsApp').click(); pg.wait_for_timeout(300)
    op=pg.evaluate('window.__opened'); F.append(('valid submit opens WhatsApp',bool(op) and op[0].startswith('https://wa.me/919990333838?text=') and 'Name: Test User' in __import__('urllib.parse').parse.unquote(op[0])))
    F.append(('success panel shown',pg.get_by_role('status').count()==1))
    pg.goto(B+'/contact'); settle(pg,300); pg.locator('input[name=website]').evaluate('e=>e.value="spam"'); pg.locator('input[name=name]').fill('Bot'); pg.locator('input[name=phone]').fill('1'); pg.locator('textarea').fill('x'); pg.get_by_role('button',name='Send via WhatsApp').click(); pg.wait_for_timeout(200)
    F.append(('honeypot blocks bot',pg.evaluate('window.__opened.length')==0))
    pg.goto(B+'/products/life-science/plant-growth-chambers/plant-growth-chamber'); settle(pg,300); pg.get_by_role('link',name='Enquiry form').click(); pg.wait_for_timeout(700)
    F.append(('product -> form prefill',pg.url.endswith('product=life-science%2Fplant-growth-chambers%2Fplant-growth-chamber') or 'product=' in pg.url)); F.append(('prefilled product text',pg.locator('select').nth(1).evaluate('e=>e.selectedOptions[0].textContent')))
    pg.goto(B+'/products/life-science/plant-growth-chambers/plant-growth-chamber'); settle(pg,300)
    F.append(('spec tables rendered',pg.locator('table').count())); F.append(('quote link has product',('Plant%20Growth%20Chamber' in (pg.get_by_role('link',name='Request a quote').first.get_attribute('href') or ''))))
    # mobile menu
    pg.set_viewport_size({'width':375,'height':800}); pg.goto(B+'/'); settle(pg,400)
    pg.get_by_label('Open menu').click(); pg.wait_for_timeout(500); F.append(('mobile menu opens',pg.get_by_role('link',name='All products').is_visible()))
    pg.screenshot(path='/tmp/shots/mobile_menu.png')
    pg.get_by_role('link',name='All products').click(); pg.wait_for_timeout(900); F.append(('mobile menu closes on nav',pg.get_by_label('Open menu').count()==1 and pg.url.endswith('/products')))
    R['functional']=F
    # ---- 4. screenshots
    pg.set_viewport_size({'width':1440,'height':900}); pg.goto(B+'/'); settle(pg,1500); pg.screenshot(path='/tmp/shots/home_desktop.png')
    pg.evaluate('window.scrollTo(0,1000)'); pg.wait_for_timeout(900); pg.screenshot(path='/tmp/shots/home_scroll.png')
    pg.goto(B+'/products/life-science/plant-growth-chambers/plant-growth-chamber'); settle(pg,800); pg.screenshot(path='/tmp/shots/product_desktop.png')
    pg.set_viewport_size({'width':390,'height':844}); pg.goto(B+'/'); settle(pg,1200); pg.screenshot(path='/tmp/shots/home_mobile.png')
    # ---- 5. axe (light + dark, desktop + mobile)
    ax=collections.OrderedDict()
    for scheme,w in (('light',1280),('dark',1280),('light',390)):
        c2=ctx_new(b,viewport={'width':w,'height':900},color_scheme=scheme); q=c2.new_page()
        for s in sample:
            q.goto(B+s); settle(q,900); q.evaluate('window.scrollTo(0,document.body.scrollHeight)'); q.wait_for_timeout(800); q.evaluate('window.scrollTo(0,0)'); q.wait_for_timeout(300)
            q.evaluate(AXE); res=q.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','best-practice']}).then(r=>r.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,t:v.nodes[0].target.join(' ').slice(0,70)})))")
            for v in res: ax.setdefault(f"{scheme}/{w}  {v['id']} [{v['impact']}]",[]).append((s,v['n'],v['t']))
        c2.close()
    R['axe']=ax
    # ---- 6. reduced motion
    c3=ctx_new(b,viewport={'width':1280,'height':800},reduced_motion='reduce'); q=c3.new_page(); q.goto(B+'/'); settle(q,800)
    R['reduced-motion: reveals visible']=q.evaluate("[...document.querySelectorAll('[data-reveal]')].every(e=>getComputedStyle(e).opacity==='1')")
    # ---- 7. perf (lab, unthrottled, images stubbed)
    perf=[]
    for s in ('/','/products/life-science/plant-growth-chambers/plant-growth-chamber'):
        c4=ctx_new(b,viewport={'width':390,'height':844}); q=c4.new_page()
        q.add_init_script("window.__lcp=0;window.__cls=0;new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__cls+=e.value}).observe({type:'layout-shift',buffered:true})")
        q.goto(B+s); settle(q,1500)
        perf.append((s[-30:],q.evaluate("({lcp:Math.round(window.__lcp),cls:+window.__cls.toFixed(4),js_kb:Math.round(performance.getEntriesByType('resource').filter(r=>r.name.endsWith('.js')).reduce((a,r)=>a+r.encodedBodySize,0)/1024),css_kb:Math.round(performance.getEntriesByType('resource').filter(r=>r.name.endsWith('.css')).reduce((a,r)=>a+r.encodedBodySize,0)/1024),fonts:performance.getEntriesByType('resource').filter(r=>/woff2?/.test(r.name)).length})")))
        c4.close()
    R['perf']=perf
    b.close()
for k,v in R.items():
    print('\n##',k)
    if isinstance(v,(list,collections.OrderedDict,dict)) and not v: print('  none'); continue
    if k=='axe':
        for kk,vv in v.items(): print('  ',kk,'->',vv[:3],f'(+{len(vv)-3} pages)' if len(vv)>3 else '')
    elif isinstance(v,list):
        for i in v[:40]: print('  ',i)
    else: print('  ',v)
