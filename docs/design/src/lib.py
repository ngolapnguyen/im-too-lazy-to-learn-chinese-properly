import html
# ---------------- pixel helpers ----------------
def pix(rows, pal, scale=1, cls='', extra=''):
    h=len(rows); w=max(len(r) for r in rows); out=[]
    for y,r in enumerate(rows):
        x=0
        while x<len(r):
            c=r[x]
            if c in pal:
                x2=x
                while x2<len(r) and r[x2]==c: x2+=1
                out.append(f'<rect x="{x}" y="{y}" width="{x2-x}" height="{h and 1}" fill="{pal[c]}"/>'); x=x2
            else: x+=1
    return f'<svg class="{cls}" viewBox="0 0 {w} {h}" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {extra}>{"".join(out)}</svg>'
def mirror(half): return [r+r[::-1] for r in half]

HEART=[".oo.oo.","offoffo","offfffo","offfffo",".offfo.","..ofo..","...o..."]
def heart(full=True, cls='heart'):
    if full: pal={'o':'#2A0A10','f':'#FF6A4D'}; rows=[r for r in HEART]; rows[1]="ohfoffo"; pal['h']='#FFC2B5'
    else: pal={'o':'#7E70B8','f':'#1E1830'}; rows=HEART
    return pix(rows,pal,cls=cls)
STAR=["....o....","...oso...","...oso...","ooosssooo",".osssssso"[:9],"..ossso..","..ososo..",".oso.oso.","oo.....oo"]
def star(full=True, cls=''):
    rows=["....o....","...ofo...","...ofo...","ooofffooo","offfffffo",".offfffo.","..offfo..",".offoffo.",".oo...oo."]
    pal={'o':'#6A4A00','f':'#F6C445'} if full else {'o':'#7E70B8','f':'#1E1830'}
    return pix(rows,pal,cls=cls)

PAL=dict(h='#E8E3F0',H='#A9A3BD',s='#F2C79B',S='#D49A6A',k='#1A0A06',r='#E8503A',R='#8C2A17',g='#F6C445',w='#FFFFFF',
         t='#2EC4B6',T='#1D8A80',p='#7A57C8',P='#4A3380',y='#F6C445',m='#1A0A06',e='#FF6A4D',b='#3B2A66')
MASTER=mirror(["......hh",".....hhh","......hh","....hhhh","...hhhhh","..hhssss","..hsssss","..hsksss","..hsssss","..hwwwss","...hwwww","...hwwwH","....wwww","...rrwwH","..rrrrwH",".rrrrrrw",".rrrrrrr",".rrggggg",".rrrrrrr",".RRRRRRR"])
PLAYER=mirror(["....kkkk","...kkkkk","..kkkkkk","..rrrrrr","..ksssss","..ksksss","..sssssS","...ssSSS","..tttttt",".ttttttt","sttttTtt","sttwwwww",".tttttTt",".tttttTt","..tttt..","..tttt..","..kkkk.."])
BOSS=mirror(["..e.......","..ee......","...epppppp","..pppppppp",".pppppppyy","ppppppyykk","ppppppyykk","pppppppyyy","pppppppppp","ppPpppppwp","ppPppppwwm","pppPpppmmm","pppppppwmm","PpppppppPp","PPpppPPPPP",".PPPP.PPPP"])
def sprite(name,cls='sprite'):
    return pix({'master':MASTER,'player':PLAYER,'boss':BOSS}[name],PAL,cls=cls)

# ---------------- icons (24px, square caps) ----------------
def ic(name, cls='', w=24):
    S=f'<svg class="{cls}" viewBox="0 0 24 24" width="{w}" height="{w}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">'
    d={
    'speaker':'<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" stroke-width="2"/><path class="wave" d="M16 9v6M20 6v12" />',
    'speaker-off':'<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" stroke-width="2"/><path d="M16 9l5 6M21 9l-5 6" stroke-width="2.5"/>',
    'check':'<path d="M4 13l6 6L21 6" stroke-width="4"/>',
    'x':'<path d="M5 5l14 14M19 5L5 19" stroke-width="4"/>',
    'lock':'<rect x="5" y="11" width="14" height="10" fill="currentColor" stroke-width="2"/><path d="M8 11V8a4 4 0 018 0v3" stroke-width="3"/>',
    'play':'<path d="M7 4v16l13-8z" fill="currentColor" stroke-width="2"/>',
    'pause':'<path d="M7 4v16M17 4v16" stroke-width="5"/>',
    'mic':'<rect x="9" y="3" width="6" height="11" fill="currentColor" stroke-width="2"/><path d="M5 11v2a7 7 0 0014 0v-2M12 20v2" stroke-width="3"/>',
    'gear':'<circle cx="12" cy="12" r="4" stroke-width="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3" stroke-width="3"/>',
    'arrow':'<path d="M4 12h15M13 6l6 6-6 6" stroke-width="3"/>',
    'back':'<path d="M20 12H5M11 6l-6 6 6 6" stroke-width="3"/>',
    'map':'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" stroke-width="2.5"/><path d="M9 4v14M15 6v14" stroke-width="2"/>',
    'book':'<path d="M4 5h7v15H4zM13 5h7v15h-7z" stroke-width="2.5"/>',
    'sword':'<path d="M5 19L18 6M14 4h6v6M5 19l-2 2M7 15l4 4" stroke-width="3"/>',
    'ear':'<path d="M7 10a5 5 0 0110 0c0 4-4 4-4 8a3 3 0 01-5 1" stroke-width="3"/>',
    'keyboard':'<rect x="2" y="6" width="20" height="12" stroke-width="2.5"/><path d="M6 10h2M11 10h2M16 10h2M7 14h10" stroke-width="2.5"/>',
    'puzzle':'<path d="M4 8h5a3 3 0 116 0h5v5a3 3 0 100 6v1H4z" stroke-width="2.5"/>',
    'eye':'<path d="M2 12c4-7 16-7 20 0-4 7-16 7-20 0z" stroke-width="2.5"/><rect x="10" y="10" width="4" height="4" fill="currentColor" stroke-width="1"/>',
    'bug':'<rect x="7" y="8" width="10" height="12" fill="currentColor" stroke-width="2"/><path d="M9 8V5l-2-2M15 8V5l2-2M3 12h4M17 12h4M3 18h4M17 18h4" stroke-width="2.5"/>',
    'reorder':'<path d="M3 7h12M11 3l4 4-4 4M21 17H9M13 13l-4 4 4 4" stroke-width="2.5"/>',
    'cloze':'<path d="M3 17h5M16 17h5M9 17h6" stroke-width="3" stroke-dasharray="2 2"/><path d="M4 8h16" stroke-width="3"/>',
    'skull':'<path d="M5 12a7 7 0 0114 0v5h-3v3H8v-3H5z" fill="currentColor" stroke-width="2"/><rect x="8" y="11" width="3" height="3" fill="#15101F" stroke="none"/><rect x="13" y="11" width="3" height="3" fill="#15101F" stroke="none"/>',
    'home':'<path d="M3 12L12 4l9 8M6 10v10h12V10" stroke-width="2.5"/>',
    'redo':'<path d="M20 12a8 8 0 11-3-6M20 4v6h-6" stroke-width="3"/>',
    'flag':'<path d="M6 21V3M6 4h12l-3 4 3 4H6" stroke-width="2.5"/>',
    'warn':'<path d="M12 3L2 21h20z" stroke-width="2.5"/><path d="M12 10v5M12 18v1" stroke-width="3"/>',
    'info':'<circle cx="12" cy="12" r="9" stroke-width="2.5"/><path d="M12 11v6M12 7v1" stroke-width="3"/>',
    'timer':'<circle cx="12" cy="13" r="8" stroke-width="2.5"/><path d="M12 8v5l3 2M9 2h6" stroke-width="2.5"/>',
    'chev':'<path d="M9 5l7 7-7 7" stroke-width="3"/>',
    }[name]
    return S+d+'</svg>'

NODE_ICON={'AUDIO_MINIMAL_PAIR':'ear','STRICT_PINYIN_TYPING':'keyboard','RADICAL_CRAFTING':'puzzle','VISUAL_DISCRIMINATION':'eye','TONE_SPEAKING_CHECK':'mic',
 'CLOZE_CONTEXT_TYPING':'cloze','TOKEN_REORDER':'reorder','SYNTAX_BUG_HUNT':'bug'}
NODE_VN={'AUDIO_MINIMAL_PAIR':'Nghe phân biệt','STRICT_PINYIN_TYPING':'Gõ pinyin','RADICAL_CRAFTING':'Ghép bộ thủ','VISUAL_DISCRIMINATION':'Nhận mặt chữ','TONE_SPEAKING_CHECK':'Luyện nói',
 'CLOZE_CONTEXT_TYPING':'Điền chỗ trống','TOKEN_REORDER':'Sắp xếp câu','SYNTAX_BUG_HUNT':'Bắt lỗi ngữ pháp'}

# ---------------- tone contours ----------------
TONE_PATH={1:[(0,5),(1,5)],2:[(0,3),(1,5)],3:[(0,2),(.45,1),(1,4)],4:[(0,5),(1,1)],5:[(0,3),(1,3)]}
TONE_SHAPE={1:'circle',2:'square',3:'diamond',4:'triangle',5:'ring'}
def tone_glyph(t, cls='tone-g'):
    pts=[(4+x*32, 28-(y-1)*6) for x,y in TONE_PATH[t]]
    d=' '.join(f'{x:.0f},{y:.0f}' for x,y in pts)
    ex,ey=pts[-1]
    return (f'<svg class="{cls} t{t}" viewBox="0 0 44 32" aria-hidden="true"><polyline points="{d}" fill="none" stroke="var(--tc)" stroke-width="4" stroke-linejoin="miter"/>'
            f'<rect x="{ex-3}" y="{ey-3}" width="7" height="7" fill="var(--tc)"/></svg>')

def tonechart(w=720,h=300, speakers=True):
    # 5-level pitch chart, 4 contours (+ neutral dashed), color + marker shape + end label
    L,R,T,B=70,w-30,24,h-46
    ys=lambda lvl: B-(lvl-1)*(B-T)/4
    xs=lambda x: L+x*(R-L-24)+12
    o=[f'<svg class="tonechart" viewBox="0 0 {w} {h}" role="img" aria-label="Biểu đồ bốn thanh điệu: thanh 1 ngang cao, thanh 2 đi lên, thanh 3 xuống rồi lên, thanh 4 đi xuống">']
    o.append(f'<rect x="0" y="0" width="{w}" height="{h}" fill="#15101F"/>')
    for lvl in range(1,6):
        y=ys(lvl); o.append(f'<line x1="{L}" x2="{R}" y1="{y}" y2="{y}" stroke="#4A3F78" stroke-width="2" stroke-dasharray="{"0" if lvl in(1,5) else "4 6"}"/>')
        o.append(f'<text x="{L-14}" y="{y+5}" text-anchor="end" font-family="IBM Plex Mono" font-weight="700" font-size="15" fill="#A298BE">{lvl}</text>')
    lab={5:'cao',3:'giữa',1:'thấp'}
    for lvl,t in lab.items(): o.append(f'<text x="12" y="{ys(lvl)+5}" font-family="Be Vietnam Pro" font-size="12" fill="#A298BE">{t}</text>')
    o.append(f'<text x="{L}" y="{h-12}" font-family="Be Vietnam Pro" font-size="13" fill="#C9C0DD">thời gian →</text>')
    cols={1:'#62CCFF',2:'#43E0A0',3:'#F6C445',4:'#FF6A4D'}
    for t in (1,2,3,4):
        pts=[(xs(x),ys(y)) for x,y in TONE_PATH[t]]
        if t==3: pts=[(xs(0),ys(2)),(xs(.25),ys(1.4)),(xs(.5),ys(1.2)),(xs(.75),ys(2.6)),(xs(1),ys(4))]
        d=' '.join(f'{x:.1f},{y:.1f}' for x,y in pts)
        off={1:-0,2:0,3:0,4:0}[t]
        o.append(f'<polyline points="{d}" fill="none" stroke="#0D0A14" stroke-width="12" stroke-linejoin="round" stroke-linecap="square"/>')
        o.append(f'<polyline points="{d}" fill="none" stroke="{cols[t]}" stroke-width="6" stroke-linejoin="round" stroke-linecap="square"/>')
        ex,ey=pts[-1]; sx,sy=pts[0]
        o.append(f'<circle cx="{sx:.1f}" cy="{sy:.1f}" r="5" fill="#0D0A14" stroke="{cols[t]}" stroke-width="3"/>')
        shp={1:f'<circle cx="{ex}" cy="{ey}" r="12" fill="{cols[t]}" stroke="#0D0A14" stroke-width="3"/>',
             2:f'<rect x="{ex-11}" y="{ey-11}" width="22" height="22" fill="{cols[t]}" stroke="#0D0A14" stroke-width="3"/>',
             3:f'<path d="M{ex} {ey-15}L{ex+15} {ey}L{ex} {ey+15}L{ex-15} {ey}z" fill="{cols[t]}" stroke="#0D0A14" stroke-width="3"/>',
             4:f'<path d="M{ex-14} {ey-12}L{ex+14} {ey-12}L{ex} {ey+13}z" fill="{cols[t]}" stroke="#0D0A14" stroke-width="3"/>'}[t]
        o.append(shp)
        o.append(f'<text x="{ex}" y="{ey+(2 if t==4 else 5)}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="15" fill="#1A0A06">{t}</text>')
    o.append('</svg>')
    return ''.join(o)

def contour_svg(t, w=360,h=180, user=None, ref_only=False):
    """larger single-tone curve with optional user pitch overlay (TONE_SPEAKING_CHECK)"""
    L,R,T,B=40,w-16,14,h-16
    ys=lambda lvl:B-(lvl-1)*(B-T)/4
    xs=lambda x:L+x*(R-L)
    o=[f'<svg class="tonechart" viewBox="0 0 {w} {h}" role="img" aria-label="Đường cao độ chuẩn và giọng của bạn">',f'<rect width="{w}" height="{h}" fill="#0D0A14"/>']
    for lvl in range(1,6):
        o.append(f'<line x1="{L}" x2="{R}" y1="{ys(lvl)}" y2="{ys(lvl)}" stroke="#2B2347" stroke-width="2"/>')
        o.append(f'<text x="{L-10}" y="{ys(lvl)+4}" text-anchor="end" font-family="IBM Plex Mono" font-weight="700" font-size="12" fill="#A298BE">{lvl}</text>')
    pts=[(xs(x),ys(y)) for x,y in TONE_PATH[t]]
    if t==3: pts=[(xs(0),ys(2)),(xs(.25),ys(1.4)),(xs(.5),ys(1.2)),(xs(.75),ys(2.6)),(xs(1),ys(4))]
    d=' '.join(f'{x:.1f},{y:.1f}' for x,y in pts)
    o.append(f'<polyline points="{d}" fill="none" stroke="#62CCFF" stroke-width="10" stroke-linejoin="round" stroke-linecap="square" opacity=".9"/>')
    o.append(f'<polyline points="{d}" fill="none" stroke="#0D0A14" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="square"/>')
    if user:
        d2=' '.join(f'{xs(x):.1f},{ys(y):.1f}' for x,y in user)
        o.append(f'<polyline points="{d2}" fill="none" stroke="#F6C445" stroke-width="5" stroke-linejoin="round" stroke-linecap="square"/>')
        for x,y in user[::2]: o.append(f'<rect x="{xs(x)-4:.1f}" y="{ys(y)-4:.1f}" width="8" height="8" fill="#F6C445" stroke="#0D0A14" stroke-width="2"/>')
    o.append('</svg>'); return ''.join(o)

# ---------------- scenes ----------------
def scene(w=320,h=120,cls='scene',moon=True,pagoda=True,moon_x=.78):
    o=[f'<svg class="{cls}" viewBox="0 0 {w} {h}" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">']
    bands=['#0D0A14','#120D1F','#18102A','#1F1535','#291A40','#35214B','#442A55']
    bh=h/len(bands)*.8
    for i,c in enumerate(bands): o.append(f'<rect x="0" y="{i*bh:.1f}" width="{w}" height="{bh+1:.1f}" fill="{c}"/>')
    o.append(f'<rect x="0" y="{len(bands)*bh:.1f}" width="{w}" height="{h}" fill="#442A55"/>')
    import random; rnd=random.Random(7)
    for _ in range(45): o.append(f'<rect x="{rnd.randrange(w)}" y="{rnd.randrange(int(h*.5))}" width="1" height="1" fill="#F6F0E4" opacity="{rnd.choice([.9,.6,.4])}"/>')
    if moon:
        cx,cy=w*moon_x,h*.28
        for dy in range(-9,10):
            hw=int((81-dy*dy)**.5); o.append(f'<rect x="{cx-hw:.0f}" y="{cy+dy:.0f}" width="{2*hw}" height="1" fill="#F6E7B0"/>')
        for dy in range(-6,7):
            hw=int((36-dy*dy)**.5); o.append(f'<rect x="{cx-hw-3:.0f}" y="{cy+dy-2:.0f}" width="{2*hw}" height="1" fill="#E3CF8D" opacity=".5"/>')
    def ridge(base,amp,col,seed,step=8):
        r=random.Random(seed); y=base; pts=[]
        for x in range(0,w+step,step):
            y=max(base-amp,min(base+amp*.3,y+r.choice([-6,-3,0,3,6]))); o.append(f'<rect x="{x}" y="{y:.0f}" width="{step}" height="{h}" fill="{col}"/>')
    ridge(h*.62,22,'#3A2650',3); ridge(h*.72,16,'#2A1B3E',11); 
    if pagoda:
        px=w*.30; base=h*.74
        tiers=[(30,5),(24,5),(18,5),(12,4)]
        y=base
        o.append(f'<rect x="{px-9:.0f}" y="{y-10:.0f}" width="18" height="10" fill="#150E22"/>')
        y-=10
        for wd,ht in tiers:
            o.append(f'<rect x="{px-wd/2-3:.0f}" y="{y-3:.0f}" width="{wd+6}" height="3" fill="#E8503A"/>'); o.append(f'<rect x="{px-wd/2:.0f}" y="{y-ht-3:.0f}" width="{wd}" height="{ht}" fill="#150E22"/>')
            o.append(f'<rect x="{px-2:.0f}" y="{y-ht-1:.0f}" width="4" height="3" fill="#F6C445"/>'); y-=ht+3
        o.append(f'<rect x="{px-1:.0f}" y="{y-8:.0f}" width="2" height="8" fill="#150E22"/>')
    ridge(h*.86,10,'#150E22',5,step=6)
    o.append(f'<rect x="0" y="{h*.93:.0f}" width="{w}" height="{h}" fill="#0D0A14"/>')
    o.append('</svg>'); return ''.join(o)

# ---------------- components ----------------
def hearts(n,total,cls=''):
    return f'<div class="hearts" role="img" aria-label="Máu: {n} trên {total}">'+''.join(heart(i<n) for i in range(total))+f'<span class="hp-num">{n}/{total}</span></div>'
def timer(sec,total,state='',label='Thời gian'):
    on=round(20*sec/total); bars=''.join(f'<i class="{"" if i<on else "off"}"></i>' for i in range(20))
    st={'crit':'crit','warn':'warn','paused':'paused','':''}[state]
    ico=ic('warn','',18) if state=='crit' else ''
    return f'<div class="timer {st}" role="timer" aria-label="{label}: còn {sec} giây"><div class="timer-bar">{bars}</div><div class="timer-num">{ico}{sec}s</div></div>'
def key(n,l=None,cls=''):
    return f'<kbd class="key {cls}">{n}{f"<i>{l}</i>" if l else ""}</kbd>'
def spk(cls='',label='Nghe',state=''):
    st={'playing':'playing','locked':'locked'}.get(state,'')
    ico='speaker-off' if state=='locked' else 'speaker'
    return f'<button class="spk {cls} {st}" aria-label="{label}" {"disabled" if state=="locked" else ""}>{ic(ico)}</button>'
def hud(title='Chương 1 · Thanh điệu',sub='Bài 2 · Nghe phân biệt',hp=(4,5),t=None,pause=True,wrap='wrap',extra=''):
    th=timer(*t[:2],state=t[2] if len(t)>2 else '') if t else '<div class="grow"></div>'
    return f'''<header class="hud"><div class="{wrap} hud-in">
    <div class="hud-meta hide-mob"><b>{title}</b><span>{sub}</span></div>
    <div class="grow" style="display:flex">{th if t else ''}</div>{extra}
    {hearts(*hp)}
    <button class="btn btn-icon" aria-label="Tạm dừng (Esc)" style="min-height:2.5rem;width:2.5rem">{ic('pause','',20)}</button>
    <span class="hint hide-tab"><kbd class="key inline">Esc</kbd></span></div></header>'''
def banner(kind,title,desc,right=''):
    ico={'ok':'check','bad':'x','info':'info','warn':'warn'}[kind]
    return f'<div class="fb {kind}" role="status"><div class="fb-ico">{ic(ico)}</div><div class="grow"><div class="fb-t">{title}</div><div class="fb-d">{desc}</div></div>{right}</div>'
def dock(left_hints, right_btn, mid=''):
    return f'''<footer class="dock"><div class="wrap dock-in"><div class="hints">{left_hints}</div><div style="flex:1"></div>{mid}{right_btn}</div></footer>'''
def kh(k,txt): return f'<span><kbd class="key inline">{k}</kbd>{txt}</span>'
def ans(n,l,text,state='',sub='',hz=False,tone=None,spkstate=None,lbl=None,icon=True,pinyin_spk=True):
    st={'sel':'is-selected','ok':'is-correct','bad':'is-wrong','lock':'is-locked','dim':'is-dim','hover':'is-hover','focus':'is-focus','':''}[state]
    lab={'sel':('Đã chọn','arrow'),'ok':('Đúng','check'),'bad':('Sai','x'),'lock':('Đã khoá','lock')}.get(state)
    stt=f'<span class="a-state">{ic(lab[1])}<span>{lbl or lab[0]}</span></span>' if lab else ''
    tg=tone_glyph(tone) if tone else ''
    sp=''
    if spkstate is not None: sp=spk('sm',f'Nghe {text}',spkstate)
    elif pinyin_spk and not hz and text: sp=spk('sm',f'Nghe {text}')
    return (f'<div class="ans {st}" {"data-selected=true" if state=="sel" else ""}><button class="ans-btn" {"aria-pressed=true" if state=="sel" else ""} {"aria-disabled=true" if state in("lock","dim") else ""}>{key(n,l)}'
            f'<span class="a-main">{tg}<span class="a-text {"hz" if hz else ""}">{text}</span>{f"<span class=a-sub>{sub}</span>" if sub else ""}</span>{stt}</button>{sp}</div>')
def pips(done,cur,total):
    return '<div class="progress-pips" role="img" aria-label="Câu %d trên %d">'%(cur+1,total)+''.join(f'<i class="{"done" if i<done else "cur" if i==cur else ""}"></i>' for i in range(total))+'</div>'
def node_head(kind,done,cur,total,extra=''):
    return f'<div class="node-head"><span class="chip gold">{ic(NODE_ICON[kind],"",16)}{NODE_VN[kind]}</span><span class="t-cap faint hide-mob">{kind}</span>{extra}{pips(done,cur,total)}</div>'
def npc_say(text,who='Sư phụ Lý'):
    return f'<div class="npc">{sprite("master")}<div class="bubble"><div class="who">{who}</div><div class="t-body">{text}</div></div></div>'

# ---------------- page shell ----------------
CSS=open(__file__.replace('lib.py','ds.css')).read()
TW_CFG='''tailwind.config={theme:{extend:{colors:{ink:{0:'#0D0A14',1:'#15101F',2:'#1E1830',3:'#2B2347'},edge:'#7E70B8',line:'#4A3F78',paper:{1:'#F6F0E4',2:'#C9C0DD',3:'#A298BE'},
vermilion:'#FF6A4D',gold:'#F6C445',jade:'#43E0A0',rose:'#FF7A93',sky:'#62CCFF'},fontFamily:{pixel:['Pixelify Sans','monospace'],body:['Be Vietnam Pro','sans-serif'],hanzi:['Noto Sans SC','sans-serif'],mono:['IBM Plex Mono','monospace']},
borderWidth:{px3:'3px'},boxShadow:{hard:'0 4px 0 0 #07050C','hard-lg':'0 6px 0 0 #07050C'},borderRadius:{DEFAULT:'0px'},maxWidth:{content:'960px',wide:'1120px'}}}}'''
FONTS='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@500;600;700&family=Noto+Sans+SC:wght@400;500;700&family=Pixelify+Sans:wght@400;500;700&display=swap" rel="stylesheet">'
def page(title,body,fs='m',motion='full',extra_css='',bodycls=''):
    return f'''<!doctype html><html lang="vi" data-fs="{fs}" data-motion="{motion}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)} — Hán Võ Quán (mockup)</title>{FONTS}<script src="https://cdn.tailwindcss.com"></script><script>{TW_CFG}</script>
<style>{CSS}{extra_css}</style></head><body class="{bodycls}">{body}</body></html>'''
