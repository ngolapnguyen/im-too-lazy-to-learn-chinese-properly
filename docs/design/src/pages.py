from lib import *
import os, random
OUT='/workspace/htt-design/mockups'
PAGES={}
def save(name,title,body,**kw): PAGES[name]=page(title,body,**kw)

HINT_QUIZ=kh('1–4','chọn')+kh('H J K L','chọn')+kh('R','nghe lại')+kh('Enter','nộp')+kh('Esc','tạm dừng')
def btn_check(disabled=False):
    return f'<button class="btn primary lg" {"disabled" if disabled else ""}>Kiểm tra <span class="kbd-in">Enter</span></button>'
def btn_next(label='Tiếp tục'): return f'<button class="btn primary lg">{label} <span class="kbd-in">Enter</span></button>'
def dock_fb(kind,title,desc,btn,extra=''):
    ico={'ok':'check','bad':'x','info':'info'}[kind]
    return f'<footer class="dock {kind}"><div class="wrap dock-in"><div class="fb {kind}" role="status"><div class="fb-ico">{ic(ico)}</div><div class="grow"><div class="fb-t">{title}</div><div class="fb-d">{desc}</div></div></div>{extra}{btn}</div></footer>'
def screen(hudh,inner,dockh,wrapcls='wrap stack'):
    return f'<div class="screen">{hudh}<main class="{wrapcls}" style="padding-top:1rem;padding-bottom:1rem;gap:.875rem">{inner}</main>{dockh}</div>'
def H(hp=(4,5),t=(24,35,''),sub='Bài 2 · Nghe phân biệt',title='Chương 1 · Thanh điệu'):
    return hud(title=title,sub=sub,hp=hp,t=t)
WB=[6,14,22,30,38,28,16,34,42,30,18,10,24,36,40,26,14,8,20,12,6]
def wavebars(): return '<div class="wavebars" aria-hidden="true">'+''.join(f'<i style="height:{h}px"></i>' for h in WB)+'</div>'

# ---------------- 01 TITLE ----------------
def title_page():
    menu=[('cur','play','Tiếp tục','Chương 1 · Bài 3 — Luyện nói','Enter'),('','sword','Chơi từ đầu','Xoá tiến độ chương này',''),('','redo','Ôn tập hôm nay','12 thẻ đến hạn · ts-fsrs','R'),('','gear','Cài đặt','Độ khó, chữ, âm thanh','S'),('','keyboard','Phím tắt','Xem bảng điều khiển','?')]
    items=''
    for st,i,t,sub,k in menu:
        cls={'cur':'is-cur'}.get(st,'')
        items+=f'<button class="menu-item {cls}">{ic(i,"mi-ico")}<span class="grow"><span style="display:block">{t}</span><small>{sub}</small></span>{key(k,cls="wide") if k else ""}</button>'
    b=f'''<div class="screen pos-rel" style="overflow:hidden"><div class="title-scene">{scene(320,200,moon=True,moon_x=.9)}<div class="glow"></div></div>
    <div class="wrap pos-rel" style="z-index:2;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.25rem;padding-top:1.5rem;padding-bottom:1rem;max-width:1120px">
      <div style="text-align:center">
        <div class="px" style="font-size:1.0625rem;color:var(--gold);letter-spacing:.3em;margin-bottom:.35rem">学 中 文 · 不 留 情</div>
        <h1 class="t-display" style="text-shadow:0 5px 0 #07050C,0 0 0 #000;color:var(--t-1)">Hán Võ Quán</h1>
        <div class="hanzi" style="font-size:1.5rem;color:var(--red);margin-top:.3rem;font-weight:700;letter-spacing:.4em">汉 武 馆</div>
        <p class="t-lead muted" style="margin-top:.6rem">Học tiếng Trung bằng bàn phím. Sai là mất máu — nhưng sư phụ luôn giải thích.</p>
      </div>
      <nav class="stack" style="width:100%;max-width:27rem;gap:.7rem;background:rgba(13,10,20,.82);padding:1rem;border:var(--bw) solid var(--edge)" aria-label="Menu chính">{items}</nav>
      <div style="display:flex;gap:2.5rem;align-items:flex-end;margin-top:-.25rem" class="hide-tab"></div>
    </div>
    <div class="pos-rel hide-tab" style="z-index:2;position:absolute;left:9%;bottom:4.6rem;width:5.5rem">{sprite("master")}</div>
    <div class="pos-rel hide-tab" style="z-index:2;position:absolute;right:9%;bottom:4.6rem;width:5rem">{sprite("player")}</div>
    <footer class="pos-rel" style="z-index:3;background:var(--bg-1);border-top:var(--bw) solid var(--line)"><div class="wrap wide" style="min-height:3.25rem;display:flex;align-items:center;gap:1.25rem" ><div class="hints">{kh("↑ ↓","chọn")}{kh("Enter","xác nhận")}{kh("Esc","quay lại")}<span class="faint">Chuột & cảm ứng dùng được ở mọi nơi</span></div><div style="flex:1"></div><span class="t-small faint">v0.3 · dữ liệu lưu trên máy bạn</span></div></footer></div>'''
    save('01-title','Menu chính',b)

# ---------------- 02 SETTINGS ----------------
def settings_page():
    diffs=[('Dễ','Đệ tử mới','×3.5 (tối thiểu 10s)','8 ♥','5 ♥','Gợi ý thanh điệu luôn bật',False),
           ('Vừa','Môn sinh','×2','5 ♥','3 ♥','Gợi ý sau khi sai 1 lần',True),
           ('Khó','Cao thủ','×1 (gốc)','3 ♥','2 ♥','Không gợi ý · sai là mất máu',False)]
    cards=''
    for n,sub,t,hp,bhp,note,sel in diffs:
        cards+=f'''<button class="diff {"sel" if sel else ""}" role="radio" aria-checked="{str(sel).lower()}"><span class="pick">{ic("check","",16)} Đang chọn</span>
        <div class="row" style="gap:.6rem"><span class="d-name">{n}</span><span class="chip">{sub}</span></div>
        <dl><dt>Thời gian / câu</dt><dd>{t}</dd><dt>Máu</dt><dd>{hp}</dd><dt>Máu boss</dt><dd>{bhp}</dd></dl><div class="t-small muted">{note}</div></button>'''
    def sr(l,d,ctrl): return f'<div class="set-row {"v" if ("class=\"seg\"" in ctrl or "slider" in ctrl) else ""}"><div class="sl"><b>{l}</b><span>{d}</span></div>{ctrl}</div>'
    seg=lambda opts,sel:'<div class="seg" role="radiogroup">'+''.join(f'<button role="radio" aria-checked="{str(o==sel).lower()}">{o}</button>' for o in opts)+'</div>'
    tog=lambda on:f'<span class="toggle {"on" if on else ""}" role="switch" aria-checked="{str(on).lower()}"><span class="tg"></span><span class="tg-lbl">{"BẬT" if on else "TẮT"}</span></span>'
    sld=lambda p:f'<div class="slider"><div class="tr"><b style="width:{p}%"></b></div><div class="th" style="left:{p}%"></div></div>'
    disp=sr('Cỡ chữ','S · M · L — áp dụng toàn app',seg(['S','M','L'],'M'))+sr('Giảm hiệu ứng','Tắt rung, nhấp nháy, gõ chữ từng ký tự',tog(False))+sr('Màu thanh điệu','Thanh 1–4 có màu + hình + số',tog(True))
    aud=sr('Âm lượng giọng','',sld(80))+sr('Tốc độ giọng','Giọng Xiaoxiao, đã làm chậm',seg(['0.75×','1×','1.25×'],'1×'))+sr('Tự phát âm','Phát khi vào câu hỏi',tog(True))
    ctl=sr('Phím chọn đáp án','Hiện trên huy hiệu',seg(['1–4','HJKL','Cả hai'],'Cả hai'))+sr('Chọn là nộp luôn','Tắt: chọn rồi nhấn Enter',tog(False))+sr('Đồng hồ đếm ngược','Tắt = chế độ luyện, không mất máu',tog(True))
    b=f'''<div class="screen">{hud(title='Cài đặt',sub='Tự lưu ngay khi đổi',hp=(5,5),t=None,wrap='wrap wide')}
    <main class="wrap wide stack" style="padding-top:1.25rem;padding-bottom:1.5rem;gap:1.1rem">
      <div class="row"><h1 class="t-h1">Độ khó</h1><span class="muted t-small">Đổi được bất cứ lúc nào, áp dụng từ node kế tiếp</span></div>
      <div role="radiogroup" aria-label="Độ khó" style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem">{cards}</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem" class="two-col3">
        <section class="panel"><div class="panel-title"><span class="t-h3">Hiển thị & trợ năng</span></div>{disp}</section>
        <section class="panel"><div class="panel-title"><span class="t-h3">Âm thanh</span></div>{aud}</section>
        <section class="panel"><div class="panel-title"><span class="t-h3">Điều khiển</span></div>{ctl}</section>
      </div></main>
    {dock(kh("Tab","chuyển mục")+kh("← →","đổi giá trị")+kh("Esc","quay lại"),'<button class="btn primary lg">Xong <span class="kbd-in">Enter</span></button>',mid='<button class="btn ghost">Khôi phục mặc định</button>')}
    </div>'''
    save('02-settings','Độ khó & cài đặt',b,extra_css='@media(max-width:1023px){.two-col3,[role=radiogroup][aria-label]{grid-template-columns:1fr!important}}')

# ---------------- 03 MAP ----------------
def map_page():
    nodes=[(12,74,'done','book','Bài học: Thanh điệu',3,None),(30,32,'done','ear','Nghe phân biệt',3,'1'),(50,72,'done','keyboard','Gõ pinyin',2,'2'),(70,32,'cur','mic','Luyện nói thanh 3',0,'3'),(88,70,'boss','skull','Boss: Quái Thanh Điệu',0,'★')]
    path=' '.join(f'{x*7.6:.0f},{y*5.2:.0f}' for x,y,*_ in nodes)
    ns=''
    for x,y,st,i,lbl,s,badge in nodes:
        c={'done':'done','cur':'cur','boss':'boss lock'}[st]
        stars=''.join(star(j<s) for j in range(3)) if st=='done' else ''
        ico=ic('lock') if st=='boss' else ic(i)
        ns+=f'''<button class="mapnode {c}" style="left:{x}%;top:{y}%" aria-label="{lbl}"><span class="mn-box">{ico}{f'<span class="mn-badge">{badge}</span>' if badge else ''}{f'<span class="mn-stars">{stars}</span>' if stars else ''}</span><span class="mn-lbl">{lbl}</span></button>'''
    b=f'''<div class="screen">{hud(title='Bản đồ',sub='Chương 1 · Thanh điệu',hp=(5,5),t=None,wrap='wrap wide')}
    <main class="wrap wide" style="padding-top:1.25rem;padding-bottom:1.5rem;display:flex;flex-direction:column;gap:1rem">
      <div class="row" style="gap:.6rem;flex-wrap:wrap"><button class="btn gold" style="min-height:2.5rem">Chương 1 · Thanh điệu <span class="chip" style="background:var(--ink);color:var(--gold);border-color:var(--ink)">2/5</span></button>
        <button class="btn" disabled style="min-height:2.5rem">{ic('lock','',16)} Chương 2 · Bộ thủ</button><button class="btn" disabled style="min-height:2.5rem">{ic('lock','',16)} Chương 3</button>
        <div style="flex:1"></div><span class="t-small muted hide-tab">Chương 1: 5 ★ / 12 ★</span></div>
      <div style="display:grid;grid-template-columns:1fr 21rem;gap:1.25rem;align-items:stretch" class="two-col">
        <div class="pos-rel panel flat" style="padding:0;min-height:30rem;overflow:hidden;box-shadow:var(--sh-1)">
          <div style="position:absolute;inset:0">{scene(240,160,moon=True,pagoda=False,moon_x=.92)}</div>
          <svg viewBox="0 0 760 520" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><polyline points="{path}" fill="none" stroke="#0D0A14" stroke-width="14" stroke-linejoin="round"/><polyline points="{path}" fill="none" stroke="#C9C0DD" stroke-width="5" stroke-dasharray="4 12" stroke-linecap="square" stroke-linejoin="round"/></svg>
          {ns}
        </div>
        <aside class="stack" style="gap:1rem">
          <section class="panel" style="border-color:var(--gold)">
            <div class="row" style="gap:.5rem;margin-bottom:.6rem"><span class="chip gold">{ic('mic','',16)}Luyện nói</span><span class="chip">Node 3/5</span></div>
            <h2 class="t-h2" style="margin-bottom:.4rem">Luyện nói thanh 3</h2>
            <p class="muted t-body">Đọc <span class="mono" style="color:var(--t-1);font-weight:700">mǎ</span> và vẽ đúng đường cong xuống–lên. Nhấn giữ <kbd class="key inline">Space</kbd> để nói.</p>
            <hr class="divider">
            <div class="t-cap faint" style="margin-bottom:.4rem">Mục tiêu sao</div>
            <ul class="stack t-small" style="gap:.35rem;list-style:none;padding:0"><li class="row" style="gap:.5rem">{star(True,'')[:0]}<span style="width:1rem">{star(True)}</span> Hoàn thành node</li><li class="row" style="gap:.5rem"><span style="width:1rem">{star(False)}</span> Độ khớp ≥ 75%</li><li class="row" style="gap:.5rem"><span style="width:1rem">{star(False)}</span> Không mất máu</li></ul>
            <button class="btn primary lg block" style="margin-top:1rem">Vào học <span class="kbd-in">Enter</span></button>
          </section>
          <section class="panel inset row" style="gap:.9rem"><div style="width:2.75rem;height:2.75rem;display:flex;align-items:center;justify-content:center;background:var(--sel-bg);border:var(--bw-thin) solid var(--gold);color:var(--gold)">{ic('redo')}</div><div class="grow" style="flex:1"><b>Ôn tập hôm nay</b><div class="t-small muted">12 thẻ đến hạn · ~6 phút</div></div>{key('R',cls='wide')}</section>
        </aside></div></main>
    {dock(kh("← →","chọn node")+kh("H L","chọn node")+kh("Enter","vào")+kh("Esc","menu"),'<button class="btn ghost">'+ic('book','',18)+' Xem lại bài học</button>')}</div>'''
    save('03-map','Bản đồ chương',b)

# ---------------- 04 LESSON ----------------
def lesson_page():
    rows=''
    data=[(1,'mā','妈','mẹ','ma (ngang, không dấu)'),(2,'má','麻','tê, vừng','má (sắc, đi lên)'),(3,'mǎ','马','ngựa','mả (hỏi), nhưng xuống thấp rồi mới lên'),(4,'mà','骂','mắng','mạ (nặng), nhưng rơi dứt khoát từ cao')]
    for t,p,h,m,v in data:
        rows+=f'<tr><td><span class="tone-tag t{t}">{t}</span></td><td><span class="t-pinyin">{p}</span></td><td>{tone_glyph(t)}</td><td class="hanzi" style="font-size:1.75rem">{h}</td><td>{m}</td><td class="muted t-small">{v}</td><td style="text-align:right">{spk("sm","Nghe "+p)}</td></tr>'
    leg=''.join(f'<span class="lg t{t}"><span class="tone-tag t{t}">{t}</span>{n}</span>' for t,n in [(1,'cao, ngang'),(2,'đi lên'),(3,'xuống rồi lên'),(4,'rơi nhanh')])
    steps=[('done','Giới thiệu thanh điệu'),('cur','Nghe & so sánh'),('','Mẹo cho người Việt'),('','Thử luyện')]
    st=''.join(f'<div class="step {c}"><span class="n">{ic("check","",14) if c=="done" else i+1}</span>{t}</div>' for i,(c,t) in enumerate(steps))
    b=f'''<div class="screen">{hud(title='Bài học 1',sub='Chương 1 · Thanh điệu',hp=(5,5),t=None,wrap='wrap wide')}
    <main class="wrap wide" style="padding-top:1.5rem;padding-bottom:2rem"><div class="two-col">
      <aside class="stepper hide-tab" style="position:sticky;top:1rem"><div class="t-cap faint">Tiến độ bài học</div>{st}
        <div class="callout sky t-small" style="margin-top:.75rem">Bài học không có đồng hồ và không mất máu. Đọc thong thả.</div></aside>
      <div class="stack" style="gap:1.25rem;min-width:0">
        {npc_say('Chỉ một âm <b class="mono">ma</b>, bốn thanh khác nhau cho bốn nghĩa khác nhau. Nghe trước, nhớ <b>hình dạng đường cao độ</b> sau.')}
        <section class="panel"><div class="panel-title"><span class="t-h2">Biểu đồ 4 thanh điệu</span><span class="chip" style="margin-left:auto">5 mức cao độ</span></div>
          {tonechart()}<div class="legend" style="margin-top:.9rem">{leg}</div></section>
        <section class="panel"><div class="panel-title"><span class="t-h2">Nghe thử cùng âm “ma”</span><button class="btn" style="margin-left:auto;min-height:2.5rem">{ic('speaker','',18)} Nghe cả 4 <span class="kbd-in">R</span></button></div>
          <table class="tbl lesson"><thead><tr><th>Thanh</th><th>Pinyin</th><th>Đường</th><th>Hán tự</th><th>Nghĩa</th><th>Gần giống tiếng Việt</th><th></th></tr></thead><tbody>{rows}</tbody></table></section>
        <div class="callout"><b>Mẹo cho người Việt:</b> tiếng Việt có 6 thanh nên bạn có lợi thế. Thanh 1 ≈ <i>ngang</i>, thanh 2 ≈ <i>sắc</i>, thanh 4 ≈ <i>nặng</i> nhưng kéo từ cao xuống. Thanh 3 là khó nhất: hạ thấp rồi mới nhích lên. “Gần giống” không phải “giống hệt”, hãy luôn nghe mẫu.</div>
      </div></div></main>
    {dock(kh("←","bước trước")+kh("Enter","tiếp")+kh("R","nghe lại")+kh("Esc","bản đồ"),'<button class="btn primary lg">Tiếp: Mẹo cho người Việt <span class="kbd-in">Enter</span></button>',mid='<button class="btn ghost">'+ic('back','',18)+' Quay lại</button>')}</div>'''
    save('04-lesson','Bài học (lý thuyết)',b)

# ---------------- QUIZ NODES ----------------
def audio_pages():
    opts=[('1','H','mā',1,'thanh 1 · cao, ngang','妈'),('2','J','má',2,'thanh 2 · đi lên','麻'),('3','K','mǎ',3,'thanh 3 · xuống rồi lên','马'),('4','L','mà',4,'thanh 4 · rơi nhanh','骂')]
    def prompt(play=False):
        return f'''<section class="panel prompt"><div class="t-h3">Bạn nghe thấy âm nào?</div>
        <div class="row" style="gap:1.5rem">{spk("lg","Phát lại",'playing' if play else '')}{wavebars()}
        <div class="stack" style="gap:.5rem;align-items:flex-start"><button class="btn" style="min-height:2.5rem">{ic("redo","",16)} Nghe lại <span class="kbd-in">R</span></button><button class="btn ghost" style="min-height:2.5rem">{ic("speaker","",16)} Nghe chậm <span class="kbd-in">Shift+R</span></button></div></div>
        <div class="t-small muted">Chỉ khác nhau ở <b>thanh điệu</b> · nghe không giới hạn</div></section>'''
    def answers(states,lock_spk=True,reveal=False):
        out=''
        for (n,l,p,t,sub,h),st in zip(opts,states):
            sp='locked' if lock_spk and not reveal else ''
            out+=ans(n,l,p,st,sub=sub,tone=t,spkstate=sp if sp else '')
        return f'<div class="answers" role="group" aria-label="Đáp án">{out}</div>'
    head=node_head('AUDIO_MINIMAL_PAIR',2,2,6)
    # a: selected 3, hover 2
    save('05a-audio-pair','Nghe phân biệt — đang chọn',screen(H(),head+prompt(True)+answers(['','hover','sel','']),dock(HINT_QUIZ,btn_check())))
    save('05b-audio-correct','Nghe phân biệt — đúng',screen(H(t=(19,35,'paused'),sub='Bài 2 · Nghe phân biệt'),head+prompt()+answers(['dim','dim','ok','dim'],reveal=True).replace('class="ans is-correct','class="ans is-correct anim'),
        dock_fb('ok','Chính xác! +10 XP','<b class="mono">mǎ</b> · 马 · ngựa — thanh 3 hạ thấp rồi nhích lên.',btn_next())))
    save('05c-audio-wrong','Nghe phân biệt — sai',screen(H(hp=(3,5),t=(19,35,'paused')),head+prompt()+answers(['bad','dim','ok','dim'],reveal=True).replace('is-wrong','is-wrong anim'),
        dock_fb('bad','Chưa đúng · −1 ♥','Bạn chọn <b class="mono">mā</b> (thanh 1). Đáp án là <b class="mono">mǎ</b> (thanh 3) — nghe lại để so sánh.',btn_next(),extra=f'<button class="btn" style="min-height:3.5rem">{ic("speaker","",18)} So sánh <span class="kbd-in">R</span></button>')))

def typing_page():
    head=node_head('STRICT_PINYIN_TYPING',3,3,6)
    prompt=f'''<section class="panel prompt-row">
      <div class="hanzi t-hanzi-xl" style="min-width:8rem;text-align:center">妈</div>
      <div class="stack" style="gap:.4rem;flex:1"><div class="t-cap faint">Gõ pinyin kèm số thanh</div><div class="t-h2">mẹ</div><div class="muted">mother · danh từ</div>
        <div class="row" style="gap:.75rem;margin-top:.4rem">{spk("lg","Nghe")}<div class="t-small muted">Nghe mẫu rồi gõ. Mẫu bị ẩn trong chế độ Khó.</div></div></div>
      <div class="callout sky t-small" style="max-width:15rem;width:100%"><b>Mẹo gõ</b><br>Thanh: <kbd class="key inline">1</kbd>–<kbd class="key inline">5</kbd> (5 = nhẹ)<br><kbd class="key inline">v</kbd> → ü</div></section>'''
    slots=f'''<div class="slots" role="group" aria-label="Pinyin">
      <div class="slot ok"><span class="s-mark">{ic("check")}</span><span class="s-val">m</span><span class="s-lbl">Âm đầu</span></div>
      <div class="slot active empty"><span class="s-val">a</span><span class="s-lbl">Vần</span></div>
      <div class="slot empty"><span class="s-val">_</span><span class="s-lbl">Thanh (1–5)</span></div></div>
      <div class="preview"><div class="row" style="gap:1rem"><span class="t-cap faint">Xem trước</span><span class="pv">ma<span style="color:var(--t-3)">_</span></span></div><div class="t-small muted">Gõ thanh điệu để hoàn tất</div></div>
      <div class="panel inset" style="padding:.75rem 1rem"><div class="cap">Bảng thanh nhanh · nhấn số trên bàn phím</div><div class="tone-strip">{"".join(f'<div>{key(t,cls="sm")}<span class="mono" style="font-weight:700;font-size:1.25rem">{["ā","á","ǎ","à","a"][t-1]}</span>{tone_glyph(t)}</div>' for t in (1,2,3,4,5))}</div></div>'''
    save('06-pinyin-typing','Gõ pinyin',screen(H(sub='Bài 3 · Gõ pinyin'),head+prompt+slots,
      dock(kh('A–Z','gõ')+kh('1–5','thanh')+kh('Backspace','xoá')+kh('R','nghe lại')+kh('Enter','nộp'),btn_check(True))))

def radical_page():
    head=node_head('RADICAL_CRAFTING',0,0,5)
    prompt=f'''<section class="panel prompt"><div class="t-h3">Ghép các bộ thủ để tạo chữ <span style="color:var(--gold)">«tốt, hay»</span></div>
      <div class="row" style="gap:1rem;justify-content:center">
        <div class="slot-big filled" aria-label="Ô 1: 女">女</div><div class="px t-h1 faint">+</div><div class="slot-big active" aria-label="Ô 2: đang chờ">?</div><div class="px t-h1 faint">=</div><div class="slot-big" style="color:var(--t-3)">?</div>
        <div class="stack" style="gap:.4rem;margin-left:1.5rem;align-items:flex-start"><div class="row" style="gap:.5rem"><span class="t-pinyin">hǎo</span>{spk("sm","Nghe hǎo")}</div><div class="t-small muted">tính từ · 好</div></div></div></section>'''
    tiles=[('1','H','女','nữ · nǚ','dim'),('2','J','子','tử · zǐ','hover'),('3','K','口','khẩu · kǒu',''),('4','L','木','mộc · mù','')]
    tl=''
    for n,l,h,s,st in tiles:
        a=ans(n,l,h,'lock' if st=='dim' else st,sub=s,hz=True,pinyin_spk=False,lbl='Đã dùng' if st=='dim' else None)
        tl+=a
    answers=f'<div><div class="cap">Chọn bộ thủ cho ô 2</div><div class="answers grid" role="group" aria-label="Bộ thủ">{tl}</div></div>'
    save('07-radical-crafting','Ghép bộ thủ',screen(H(sub='Bài 4 · Ghép bộ thủ'),head+prompt+answers,
      dock(kh('1–4','đặt')+kh('H J K L','đặt')+kh('Backspace','gỡ')+kh('Enter','nộp'),btn_check(True))))

def visual_page():
    head=node_head('VISUAL_DISCRIMINATION',1,1,6)
    prompt=f'''<section class="panel prompt"><div class="t-h3">Chữ nào có nghĩa là <span style="color:var(--gold)">«mắt»</span>?</div><div class="row" style="gap:.75rem;justify-content:center"><span class="t-pinyin">mù</span>{spk("sm","Nghe mù")}<span class="chip">Các chữ rất giống nhau</span></div></section>'''
    tl=''.join([ans('1','H','目','sel',hz=True,pinyin_spk=False).replace('class="ans is-selected"','class="ans is-selected is-focus"'),ans('2','J','日','',hz=True,pinyin_spk=False),ans('3','K','白','hover',hz=True,pinyin_spk=False),ans('4','L','自','',hz=True,pinyin_spk=False)])
    save('08-visual-discrimination','Nhận mặt chữ',screen(H(sub='Bài 5 · Nhận mặt chữ',t=(21,35,'')),head+prompt+f'<div class="answers grid" role="group" aria-label="Chữ">{tl}</div>',
      dock(HINT_QUIZ,btn_check())))

def tone_speak_page():
    head=node_head('TONE_SPEAKING_CHECK',3,3,5)
    user=[(0,2.1),(.12,1.7),(.25,1.4),(.4,1.3),(.55,1.6),(.7,2.5),(.85,3.2),(1,3.6)]
    prompt=f'''<section class="panel mic-row">
      <div class="stack" style="align-items:center;justify-content:center;text-align:center;gap:.5rem">
        <div class="t-cap faint">Đọc to</div><div class="hanzi t-hanzi-xl">马</div>
        <div class="row" style="gap:.6rem"><span class="t-pinyin" style="font-size:2.25rem">mǎ</span>{spk("","Nghe mẫu")}</div><div class="muted">ngựa · thanh 3</div></div>
      <div class="stack" style="gap:.6rem"><div class="row"><span class="t-h3">Đường cao độ</span><span style="flex:1"></span>
        <span class="chip sky"><svg width="22" height="8"><rect y="2" width="22" height="5" fill="#62CCFF"/></svg>Mẫu</span><span class="chip gold"><svg width="22" height="8"><rect y="2" width="4" height="4" fill="#F6C445"/><rect x="9" y="2" width="4" height="4" fill="#F6C445"/><rect x="18" y="2" width="4" height="4" fill="#F6C445"/></svg>Giọng bạn</span></div>
        {contour_svg(3,w=520,h=250,user=user)}</div></section>
      <section class="panel inset row" style="gap:1.5rem;padding:1rem 1.5rem">
        <div class="mic"><button class="mic-btn idle" aria-label="Giữ Space để nói">{ic("mic")}</button></div>
        <div class="stack" style="flex:1;gap:.5rem"><div class="row"><b>Độ khớp đường cong</b><span style="flex:1"></span><span class="px t-h2" style="color:var(--jade)">82%</span></div>
          <div class="scorebar">{''.join(f'<i class="{"" if i<16 else "off"}"></i>' for i in range(20))}<span class="thr" style="left:calc(75% + 1px)"></span></div>
          <div class="t-small muted">Ngưỡng đạt: 75% (vạch vàng) · giọng thấp–cao so với chính bạn, không cần giọng chuẩn.</div></div>
        <div class="stack" style="gap:.4rem"><span class="chip jade">{ic("check","",14)} Đạt</span><span class="t-small muted">Lần thử 2/3</span></div></section>'''
    save('09-tone-speaking','Luyện nói',screen(H(sub='Bài 6 · Luyện nói',t=(30,45,'paused')),head+prompt,
      dock_fb('ok','Đạt! +15 XP','Đường cong xuống rồi lên khá chuẩn. Đoạn cuối hơi thấp — nâng giọng thêm một chút.',btn_next(),
        extra=f'<button class="btn" style="min-height:3.5rem">{ic("redo","",18)} Thử lại <span class="kbd-in">R</span></button><span class="hints hide-tab" style="margin-right:.5rem">{kh("Space","giữ để nói")}</span>')))

def cloze_page():
    head=node_head('CLOZE_CONTEXT_TYPING',1,1,6)
    prompt=f'''<section class="panel prompt" style="gap:1.1rem"><div class="t-h3">Điền từ còn thiếu bằng pinyin</div>
      <div class="row" style="gap:.4rem;align-items:flex-end;justify-content:center;flex-wrap:wrap">
        <div class="stack" style="align-items:center;gap:0"><span class="mono muted t-small">wǒ</span><span class="hanzi t-hanzi-l">我</span></div>
        <div class="stack" style="align-items:center;gap:0"><span class="mono muted t-small">xiǎng</span><span class="hanzi t-hanzi-l">想</span></div>
        <div class="stack" style="align-items:center;gap:0"><span class="mono muted t-small">hē</span><span class="hanzi t-hanzi-l">喝</span></div>
        <div class="stack" style="align-items:center;gap:0"><span class="mono t-small" style="color:var(--sky)">?</span><span class="hanzi t-hanzi-l" style="min-width:6.5rem;text-align:center;border-bottom:var(--bw) solid var(--sky);background:var(--info-bg);color:var(--sky)">　</span></div>
        <div class="stack" style="align-items:center;gap:0"><span class="mono muted t-small">&nbsp;</span><span class="hanzi t-hanzi-l">。</span></div>
        <div style="margin-left:1rem;padding-bottom:.5rem">{spk("","Nghe cả câu")}</div></div>
      <div class="t-lead">“Tôi muốn uống <b style="color:var(--sky)">nước</b>.”</div></section>'''
    inp=f'''<div><div class="cap">Gõ pinyin của từ còn thiếu (kèm số thanh)</div><div class="slot active" style="min-height:5rem;flex-direction:row;justify-content:flex-start;padding:0 1.25rem;gap:.1rem"><span class="s-val" style="font-size:2.5rem">shui</span><span class="s-val" style="font-size:2.5rem;color:var(--t-3)">_</span>
      <span class="chip" style="margin-left:auto">Từ cần điền · 1 từ · 水</span></div></div>
      <div class="preview"><div class="row" style="gap:1rem"><span class="t-cap faint">Xem trước</span><span class="pv">shuǐ?</span>{spk("sm","Nghe")}</div><div class="t-small muted">Gợi ý: không có thanh nào hết → thêm số 1–5</div></div>'''
    save('10-cloze','Điền chỗ trống',screen(H(sub='Bài 7 · Điền chỗ trống'),head+prompt+inp,
      dock(kh('A–Z','gõ')+kh('1–5','thanh')+kh('Tab','gợi ý (−1♥ ở Khó)')+kh('Enter','nộp'),btn_check(True))))

def reorder_page():
    head=node_head('TOKEN_REORDER',2,2,6)
    prompt=f'''<section class="panel prompt"><div class="t-cap faint">Sắp xếp thành câu</div><div class="t-h2">“Tôi thích học tiếng Trung.”</div><div class="row" style="gap:.6rem;justify-content:center"><span class="muted t-small">Nghe câu mẫu sau khi nộp</span></div></section>'''
    def tok(h,p,cls='tok'): return f'<span class="{cls}"><span class="col"><span>{h}</span><span class="py">{p}</span></span></span>'
    tray=f'''<div><div class="cap">Câu của bạn</div><div class="tray" aria-label="Khay đáp án"><span class="num">1</span>{tok("我","wǒ")}<span class="num">2</span>{tok("喜欢","xǐhuan")}<span class="num">3</span><span class="hole">trống</span><span class="num">4</span><span class="hole">trống</span></div></div>'''
    bank=''
    for n,l,h,p,st in [('1','H','我','wǒ','used'),('2','J','喜欢','xǐhuan','used'),('3','K','学','xué',''),('4','L','中文','zhōngwén','hover')]:
        cls='tok '+('used' if st=='used' else '')+(' is-hover' if st=='hover' else '')
        bank+=f'<button class="{cls}" style="{"background:#3A3060;transform:translateY(-2px)" if st=="hover" else ""}">{key(n,l,"sm")}<span class="col"><span>{h}</span><span class="py">{p}</span></span>{"<span style=margin-left:auto class=chip>Đã đặt</span>" if st=="used" else ""}</button>'
    save('11-token-reorder','Sắp xếp câu',screen(H(sub='Bài 8 · Sắp xếp câu'),head+prompt+tray+f'<div><div class="cap">Kho từ — nhấn số để đặt vào ô trống kế tiếp</div><div class="bank" role="group">{bank}</div></div>',
      dock(kh('1–4','đặt từ')+kh('Backspace','gỡ từ cuối')+kh('Enter','nộp'),btn_check(True))))

def bug_page():
    head=node_head('SYNTAX_BUG_HUNT',3,3,6)
    prompt=f'''<section class="panel prompt"><div class="t-h3">Câu này có <span style="color:var(--rose)">1 lỗi</span>. Tìm từ sai.</div><div class="t-lead muted">“Tôi không có bạn.”</div></section>'''
    toks=[('1','H','我','wǒ','dim'),('2','J','不','bù','ok'),('3','K','有','yǒu','dim'),('4','L','朋友','péngyou','dim')]
    tl=''
    for n,l,h,p,st in toks:
        a=ans(n,l,h,st,sub=p,hz=True,pinyin_spk=False,lbl='Đây là lỗi' if st=='ok' else None)
        tl+=a
    expl=f'''<div class="callout jade"><b>Sửa:</b> <span class="hanzi" style="font-size:1.25rem">我 <u style="text-decoration-color:var(--jade);text-decoration-thickness:3px">没</u>有 朋友</span> — “有” chỉ phủ định bằng <b class="hanzi">没</b>, không bao giờ dùng <b class="hanzi">不</b>.</div>'''
    save('12-syntax-bug-hunt','Bắt lỗi ngữ pháp',screen(H(sub='Bài 9 · Bắt lỗi ngữ pháp',t=(18,35,'paused')),head+prompt+f'<div class="answers grid" role="group" aria-label="Từ">{tl}</div>'+expl,
      dock_fb('ok','Bắt đúng! +15 XP','Phủ định của 有 là 没有. Thêm điểm ngữ pháp này vào Sổ tay.',btn_next(),extra=f'<button class="btn" style="min-height:3.5rem">{ic("book","",18)} Sổ tay</button>')))

# ---------------- 13 BOSS ----------------
def boss_page():
    hpbar=lambda n,off=0: '<div class="boss-bar" role="img" aria-label="Máu boss">'+''.join(f'<i class="{"" if i<n else "off"}"></i>' for i in range(20))+'</div>'
    stage=f'''<div class="stage"><div style="position:absolute;inset:0">{scene(240,90,moon=False,pagoda=True)}</div>
      <div class="tag l"><div class="t-cap faint">Đệ tử (bạn)</div>{hearts(4,5)}</div>
      <div class="tag r"><div class="row" style="margin-bottom:.3rem"><b class="px">Quái Thanh Điệu</b><span style="flex:1"></span><span class="mono t-small" style="color:var(--rose);font-weight:700">3/5 ♥</span></div>{hpbar(12)}</div>
      <div class="actor" style="left:12%;width:5.5rem">{sprite("player")}</div>
      <div class="actor" style="right:14%;width:7rem">{sprite("boss")}</div>
      <div class="dmg" style="right:34%;top:46%">−1 ♥ ✦</div></div>'''
    q=f'''<section class="panel" style="display:flex;align-items:center;gap:1.25rem;padding:.6rem 1.25rem"><span class="chip red">{ic("skull","",16)} Đòn 3/5</span>
      <div class="t-h3" style="flex:1">Quái hét lên: <span class="mono" style="font-size:1.5rem">mà</span> — là thanh mấy?</div>{spk("","Nghe boss")}</section>'''
    opts=[('1','H','Thanh 1 · ngang',1,'hover'),('2','J','Thanh 2 · đi lên',2,''),('3','K','Thanh 3 · xuống rồi lên',3,''),('4','L','Thanh 4 · rơi nhanh',4,'sel')]
    a=''.join(ans(n,l,t,st,tone=tn,pinyin_spk=False).replace('class="a-text "','class="a-text" style="font-family:var(--font-body);font-size:1.25rem;font-weight:600"') for n,l,t,tn,st in opts)
    save('13-boss','Boss',screen(H(title='Boss · Chương 1',sub='Quái Thanh Điệu',hp=(4,5),t=(9,15,'warn')),stage+q+f'<div class="answers" style="gap:.5rem" role="group">{a}</div>',
      dock(HINT_QUIZ,btn_check()),wrapcls='wrap stack'),extra_css='.answers .ans{min-height:3.25rem}.answers .ans-btn{padding-top:.25rem;padding-bottom:.25rem}.stage{height:11rem}.stage .actor[style*=right]{width:7rem!important}')

# ---------------- 14 RESULTS ----------------
def results_page():
    mis=''.join(f'<tr><td><span class="tone-tag t{t}">{t}</span></td><td class="t-pinyin">{p}</td><td class="hanzi" style="font-size:1.5rem">{h}</td><td>{m}</td><td style="text-align:right">{spk("sm","Nghe "+p)}</td></tr>' for t,p,h,m in [(3,'mǎ','马','ngựa'),(1,'mā','妈','mẹ')])
    b=f'''<div class="screen pos-rel" style="overflow:hidden"><div class="title-scene" style="opacity:.55">{scene(320,200,pagoda=True)}</div>
    <main class="wrap pos-rel" style="z-index:2;flex:1;display:flex;flex-direction:column;justify-content:center;padding-top:1.25rem;padding-bottom:1.25rem;gap:1rem">
      <section class="panel" style="padding:1.5rem 2rem;background:rgba(30,24,48,.97)">
        <div style="text-align:center"><div class="chip gold">Chương 1 · Bài 2 hoàn thành</div>
        <h1 class="t-h1" style="font-size:2.5rem;margin:.6rem 0 .8rem">Đánh bại Quái Thanh Điệu!</h1>
        <div class="results-stars" role="img" aria-label="3 trên 3 sao"><span>{star(True)}</span><span class="mid">{star(True)}</span><span>{star(True)}</span></div>
        <div class="t-small muted" style="margin-top:.6rem">★★★ — Độ chính xác ≥ 90%, không mất quá 2 máu, đánh bại boss</div></div>
        <div class="row" style="gap:.75rem;margin:1.1rem 0">
          <div class="stat"><b style="color:var(--jade)">92%</b><span>Chính xác</span></div><div class="stat"><b>02:14</b><span>Thời gian</span></div>
          <div class="stat"><b style="color:var(--rose)">3/5 ♥</b><span>Máu còn lại</span></div><div class="stat"><b style="color:var(--gold)">+120</b><span>XP</span></div></div>
        <div class="row" style="gap:1.25rem;align-items:flex-start" ><div style="flex:1"><div class="cap">Cần ôn lại — đã thêm vào thẻ ôn tập</div><table class="tbl"><tbody>{mis}</tbody></table></div>
        <div class="stack" style="width:19rem;gap:.7rem"><button class="btn primary lg block">Chương tiếp theo <span class="kbd-in">Enter</span></button><button class="btn block">{ic('redo','',18)} Chơi lại <span class="kbd-in">R</span></button><button class="btn ghost block">{ic('map','',18)} Về bản đồ <span class="kbd-in">Esc</span></button></div></div>
      </section></main></div>'''
    save('14-results','Kết quả',b)

# ---------------- 15 PAUSE ----------------
def pause_page():
    base=screen(H(t=(24,35,'paused')),node_head('AUDIO_MINIMAL_PAIR',2,2,6)+f'''<section class="panel prompt"><div class="t-h3">Bạn nghe thấy âm nào?</div><div class="row">{spk("xl","")}{wavebars()}</div></section>'''+f'<div class="answers">{ans("1","H","mā","",tone=1)}{ans("2","J","má","",tone=2)}</div>',dock(HINT_QUIZ,btn_check(True)))
    items=[('is-cur','play','Tiếp tục','Esc'),('','redo','Chơi lại node này','R'),('','gear','Cài đặt','S'),('','map','Về bản đồ','M')]
    mi=''.join(f'<button class="menu-item {c}">{ic(i,"mi-ico")}<span class="grow">{t}</span>{key(k,cls="wide")}</button>' for c,i,t,k in items)
    b=f'''<div class="pos-rel" style="height:100vh;overflow:hidden"><div style="filter:saturate(.6)" aria-hidden="true">{base}</div>
      <div class="scrim" role="dialog" aria-modal="true" aria-labelledby="pt"><div class="modal"><div class="modal-h">{ic("pause","",22)}<h2 id="pt" class="t-h2" style="flex:1">Tạm dừng</h2><span class="chip sky">{ic("timer","",14)} Đồng hồ đã dừng</span></div>
        <div class="modal-b"><div class="callout sky t-small">Tiến độ node được giữ nguyên. Chơi lại sẽ làm lại từ câu 1.</div>{mi}</div>
        <div class="dock" style="position:static"><div class="dock-in" style="padding:.5rem 1.5rem"><div class="hints">{kh("↑ ↓","chọn")}{kh("Enter","xác nhận")}{kh("Esc","tiếp tục")}</div></div></div></div></div></div>'''
    save('15-pause','Tạm dừng',b)

# ---------------- 16 ANSWER STATES ----------------
def states_page():
    S=[('1. Mặc định (default)','',''),('2. Hover chuột','hover','Nền sáng hơn, nổi lên 2px, huy hiệu phím viền trắng'),('3. Focus bàn phím','focus','Vòng 2 lớp: trắng + xanh trời, cách 3px — luôn hiện, không chỉ màu'),
       ('4. Đã chọn (chưa chấm)','sel','Viền vàng + vạch trái dày + huy hiệu vàng + nhãn “Đã chọn” + chìm xuống 2px'),('5. Đúng','ok','Viền xanh ngọc + vạch trái + dấu ✓ + nhãn “Đúng”'),
       ('6. Sai','bad','Viền NÉT ĐỨT + sọc chéo + chữ gạch ngang + dấu ✕ + nhãn “Sai”'),('7. Khoá / vô hiệu','lock','Viền chấm, nền phẳng, biểu tượng ổ khoá, bỏ bóng — không bấm được'),('8. Mờ đi sau khi chấm (không phải đáp án)','dim','Giữ chữ đọc được (≥ 4.5:1), bỏ bóng, không tương tác')]
    rows=''
    for t,st,d in S:
        rows+=f'<div><div class="row" style="margin-bottom:.4rem;align-items:baseline"><span class="t-h3" style="font-size:1.0625rem">{t}</span><span class="t-small muted">{d}</span></div>{ans("2","J","má",st,sub="thanh 2 · đi lên",tone=2,spkstate="" )}</div>'
    tiles=''.join(ans(str(i+1),'HJKL'[i],h,s,hz=True,pinyin_spk=False) for i,(h,s) in enumerate([('目',''),('日','sel'),('白','ok'),('自','bad')]))
    b=f'''<div class="screen"><header class="hud"><div class="wrap hud-in"><div class="brand px">Hán Võ Quán · Hệ thống đáp án</div></div></header>
    <main class="wrap stack" style="padding-top:1.5rem;padding-bottom:2rem;gap:1.25rem">
      <div><h1 class="t-h1">Answer row — 8 trạng thái</h1><p class="muted">Chiều rộng 100% khung nội dung (960px desktop). Mỗi trạng thái tách biệt bằng ít nhất 2 tín hiệu ngoài màu: viền, biểu tượng, nhãn chữ, hoa văn.</p></div>
      {rows}
      <div><h2 class="t-h2" style="margin:.5rem 0">Biến thể lưới (4 cột chiếm 100% chiều rộng) — mặc định · đã chọn · đúng · sai</h2><div class="answers grid">{tiles}</div></div></main></div>'''
    save('16-answer-states','Trạng thái đáp án',b)

# ---------------- 17 COMPONENTS ----------------
def components_page():
    def sec(t,inner,note=''): return f'<section class="panel"><div class="panel-title"><h2 class="t-h2">{t}</h2><span class="muted t-small">{note}</span></div>{inner}</section>'
    btns=''
    for cls,l in [('','Phụ'),('primary','Chính'),('gold','Thưởng'),('ghost','Ghost'),('danger','Nguy hiểm')]:
        btns+=f'<div class="stack" style="gap:.6rem"><div class="cap">{l}</div><button class="btn {cls}">Mặc định</button><button class="btn {cls} is-hover">Hover</button><button class="btn {cls} is-focus">Focus</button><button class="btn {cls} is-active">Active</button><button class="btn {cls}" disabled>Disabled</button></div>'
    keys=f'<div class="row" style="gap:1rem;flex-wrap:wrap">{key("1","H")}{key("2","J")}{key("3","K")}{key("4","L")}{key("R","",cls="wide")}{key("Enter",cls="wide")}{key("Space",cls="wide")}{key("Esc",cls="wide")}<span class="t-small muted">· nhỏ</span>{key("1","H","sm")}<kbd class="key inline">Tab</kbd></div>'
    spks=''.join(f'<div class="stack" style="align-items:center;gap:.4rem">{spk(c,"Nghe",s)}<span class="t-small muted">{n}</span></div>' for c,s,n in [('','','mặc định'),('','playing','đang phát'),('','locked','khoá (chưa được nghe)'),('sm','','nhỏ 36px'),('lg','','lớn 72px')])
    hz=f'<div class="row" style="gap:2rem;flex-wrap:wrap">{hearts(5,5)}{hearts(3,5)}{hearts(1,5)}<div class="t-small muted">Hộp tim: đầy = tim đặc có viền sáng · mất = tim rỗng viền tím + số “3/5”</div></div>'
    tm=''.join(f'<div class="row" style="gap:1rem"><span class="t-small muted" style="width:9rem">{n}</span><div style="flex:1">{timer(s,35,st)}</div></div>' for n,s,st in [('Bình thường >50%',28,''),('Cảnh báo ≤ 30% (vàng)',9,'warn'),('Nguy cấp ≤ 5s (sọc + ⚠)',3,'crit'),('Tạm dừng',19,'paused')])
    sl=f'''<div class="stack" style="gap:.8rem"><div class="slots"><div class="slot empty"><span class="s-val">_</span><span class="s-lbl">Trống</span></div><div class="slot active empty"><span class="s-val">_</span><span class="s-lbl">Đang nhập</span></div><div class="slot"><span class="s-val">sh</span><span class="s-lbl">Đã gõ</span></div></div>
      <div class="slots"><div class="slot ok"><span class="s-mark">{ic("check")}</span><span class="s-val">m</span><span class="s-lbl">Đúng</span></div><div class="slot bad"><span class="s-mark">{ic("x")}</span><span class="s-val">o</span><span class="s-lbl">Sai</span></div><div class="slot ok"><span class="s-mark">{ic("check")}</span><span class="s-val">1</span><span class="s-lbl">Thanh</span></div></div></div>'''
    fbs=banner('ok','Chính xác! +10 XP','Mô tả ngắn lý do / mẹo.')+'<div style="height:.6rem"></div>'+banner('bad','Chưa đúng · −1 ♥','Cho biết đáp án đúng và vì sao.')+'<div style="height:.6rem"></div>'+banner('info','Gợi ý','Thanh 3 hạ thấp rồi nhích lên.')+'<div style="height:.6rem"></div>'+banner('warn','Sắp hết giờ','Còn 5 giây.')
    tones=''.join(f'<div class="stack" style="align-items:center;gap:.4rem"><span class="tone-tag t{t}" style="width:2.25rem;height:2.25rem">{t}</span>{tone_glyph(t)}<span class="t-small muted">{n}</span></div>' for t,n in [(1,'● tròn'),(2,'■ vuông'),(3,'◆ thoi'),(4,'▼ tam giác'),(5,'nhẹ')])
    modal=f'<div class="pos-rel" style="min-height:15rem;background:var(--bg-0);padding:1rem"><div class="modal" style="margin:0 auto"><div class="modal-h"><h3 class="t-h3" style="flex:1">Thoát node?</h3></div><div class="modal-b"><p class="muted">Tiến độ câu hiện tại sẽ mất.</p><div class="row"><button class="btn ghost" style="flex:1">Huỷ <span class="kbd-in">Esc</span></button><button class="btn danger" style="flex:1">Thoát</button></div></div></div></div>'
    chips='<div class="row" style="gap:.5rem;flex-wrap:wrap"><span class="chip">Mặc định</span><span class="chip gold">Vàng</span><span class="chip jade">Ngọc</span><span class="chip red">Chu sa</span><span class="chip sky">Trời</span></div>'
    b=f'''<div class="screen"><header class="hud"><div class="wrap wide hud-in"><div class="brand px">Hán Võ Quán · Thư viện component</div></div></header>
    <main class="wrap wide stack" style="padding-top:1.5rem;padding-bottom:2rem;gap:1.25rem">
    {sec('Button','<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:1rem">'+btns+'</div>','min-height 44px · hover nổi 2px · active chìm 4px')}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.25rem" class="two-col">{sec('Key badge',keys,'số + chữ HJKL')}{sec('Speaker button',f'<div class="row" style="gap:1.5rem;flex-wrap:wrap;align-items:flex-start">{spks}</div>')}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.25rem" class="two-col">{sec('HP hearts',hz)}{sec('Timer bar',f'<div class="stack" style="gap:.8rem">{tm}</div>','20 khối + số giây')}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.25rem" class="two-col">{sec('Pinyin input slots',sl,'full-width, 3 cột bằng nhau')}{sec('Feedback banner',fbs)}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.25rem" class="two-col">{sec('Modal',modal)}{sec('Chip & thanh điệu',chips+'<hr class="divider"><div class="row" style="gap:1.5rem;flex-wrap:wrap">'+tones+'</div>','màu + hình + số')}</div>
    </main></div>'''
    save('17-components','Component',b)

# ---------------- 18 TOKENS ----------------
def tokens_page():
    from contrast import P,cr
    def sw(n,hexv,on,note=''): 
        return f'<div class="sw" style="background:{hexv};color:{on}"><span>{n}<br>{hexv}</span></div><div class="t-small muted" style="margin:.2rem 0 .6rem">{note}</div>'
    surf=[('bg-0 nền',P['bg0'],'t1'),('bg-1 thanh/ô',P['bg1'],'t1'),('bg-2 panel',P['bg2'],'t1'),('bg-3 nổi/hover',P['bg3'],'t1'),('ok-bg',P['okbg'],'jade'),('bad-bg',P['badbg'],'rose'),('sel-bg',P['selbg'],'gold'),('info-bg',P['infobg'],'sky')]
    acc=[('red chu sa',P['red'],'ink'),('gold',P['gold'],'ink'),('jade',P['jade'],'ink'),('rose',P['rose'],'ink'),('sky',P['sky'],'ink'),('t-1 chữ chính',P['t1'],'bg0'),('t-2 chữ phụ',P['t2'],'bg0'),('t-3 chữ mờ',P['t3'],'bg0')]
    def grid(lst,bgs): 
        return '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:.75rem">'+''.join(f'<div><div class="sw" style="background:{h};color:{P[o]}"><span>{n}<br>{h}</span></div><div class="t-small muted" style="margin-top:.2rem">{P[o]} → {cr(h,P[o]):.1f}:1</div></div>' for n,h,o in lst)+'</div>'
    typ=''.join(f'<tr><td class="mono t-small muted">{n}</td><td><span class="{c}" style="{s}">{t}</span></td><td class="mono t-small muted">{sz}</td></tr>' for n,c,s,t,sz in [
     ('display','t-display','','Hán Võ Quán','56 / 1.0 · Pixelify 700'),('h1','t-h1','','Cài đặt & độ khó','32 / 1.1 · Pixelify 700'),('h2','t-h2','','Biểu đồ thanh điệu','24 / 1.15 · Pixelify 600'),
     ('h3','t-h3','','Bạn nghe thấy âm nào?','20 / 1.3 · Be Vietnam Pro 700'),('lead','t-lead','','Sư phụ giải thích chậm rãi.','18 / 1.55'),('body','t-body','','Văn bản thường dùng cho đoạn lý thuyết.','16 / 1.55'),('small','t-small','','Chú thích, nhãn phụ trợ','14 / 1.45'),('caption','t-cap','','Nhãn viết hoa nhỏ','12 · +6% · 600'),
     ('pinyin','t-pinyin','','mā má mǎ mà','24 · Plex Mono 600'),('hanzi-m','t-hanzi-m','','你好 学习','32 · Noto Sans SC 500'),('hanzi-l','t-hanzi-l','','马 妈','48'),('hanzi-xl','t-hanzi-xl','','麻','96')])
    sp=''.join(f'<div class="row" style="gap:.75rem"><span class="mono t-small" style="width:6rem">space-{n}</span><div style="height:1rem;background:var(--sky);width:{px}px"></div><span class="t-small muted">{px}px</span></div>' for n,px in [(1,4),(2,8),(3,12),(4,16),(5,24),(6,32),(8,48)])
    fs=''.join(f'<div class="panel flat inset" style="padding:1rem"><div class="cap">Cỡ chữ {n}</div>{ans("1","H","mā","",tone=1,sub="thanh 1")}<div class="t-small muted" style="margin-top:.5rem">root {r}px · hit target 4rem × scale</div></div>' for n,r in [('S',15),('M',17),('L',19)])
    sh=''.join(f'<div class="stack" style="gap:.4rem;align-items:center"><div style="width:7rem;height:4rem;background:var(--bg-3);{s}"></div><span class="t-small muted mono">{n}</span></div>' for n,s in [('border 2 / decor','border:2px solid var(--line)'),('border 3 / interactive','border:3px solid var(--edge)'),('shadow-1','border:3px solid var(--edge);box-shadow:0 4px 0 #07050C'),('shadow-2','border:3px solid var(--edge);box-shadow:0 6px 0 #07050C'),('focus ring','box-shadow:0 0 0 3px var(--bg-0),0 0 0 6px var(--focus-2);outline:3px solid #fff;outline-offset:3px')])
    b=f'''<div class="screen"><header class="hud"><div class="wrap wide hud-in"><div class="brand px">Hán Võ Quán · Design tokens</div></div></header>
    <main class="wrap wide stack" style="padding-top:1.5rem;padding-bottom:2rem;gap:1.25rem">
      <section class="panel"><h2 class="t-h2" style="margin-bottom:.8rem">Màu — bề mặt (chữ đặt trên + tỉ lệ tương phản)</h2>{grid(surf,0)}</section>
      <section class="panel"><h2 class="t-h2" style="margin-bottom:.8rem">Màu — nhấn & chữ (trên nền chỉ định)</h2>{grid(acc,0)}</section>
      <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:1.25rem" class="two-col"><section class="panel"><h2 class="t-h2" style="margin-bottom:.8rem">Thang chữ</h2><table class="tbl"><tbody>{typ}</tbody></table></section>
      <div class="stack"><section class="panel"><h2 class="t-h2" style="margin-bottom:.8rem">Khoảng cách (4px grid)</h2><div class="stack" style="gap:.5rem">{sp}</div></section>
      <section class="panel"><h2 class="t-h2" style="margin-bottom:.8rem">Viền · bóng · focus</h2><div class="row" style="gap:1rem;flex-wrap:wrap">{sh}</div></section></div></div>
      <section class="panel"><h2 class="t-h2" style="margin-bottom:.8rem">Cỡ chữ S / M / L (toàn bộ theo rem)</h2><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem">{fs}</div></section>
    </main></div>'''
    save('18-tokens','Design tokens',b)

if __name__=='__main__':
    for f in [title_page,settings_page,map_page,lesson_page,audio_pages,typing_page,radical_page,visual_page,tone_speak_page,cloze_page,reorder_page,bug_page,boss_page,results_page,pause_page,states_page,components_page,tokens_page]: f()
    idx=[('01-title','Menu chính'),('02-settings','Độ khó & cài đặt'),('03-map','Bản đồ chương'),('04-lesson','Bài học (lý thuyết + biểu đồ SVG)'),('05a-audio-pair','Nghe phân biệt · đang chọn'),('05b-audio-correct','Nghe phân biệt · đúng'),('05c-audio-wrong','Nghe phân biệt · sai'),('06-pinyin-typing','Gõ pinyin'),('07-radical-crafting','Ghép bộ thủ'),('08-visual-discrimination','Nhận mặt chữ'),('09-tone-speaking','Luyện nói (pitchy)'),('10-cloze','Điền chỗ trống'),('11-token-reorder','Sắp xếp câu'),('12-syntax-bug-hunt','Bắt lỗi ngữ pháp'),('13-boss','Boss'),('14-results','Kết quả'),('15-pause','Tạm dừng'),('16-answer-states','8 trạng thái đáp án'),('17-components','Thư viện component'),('18-tokens','Design tokens')]
    li=''.join(f'<a class="menu-item" href="{n}.html"><span class="key wide">{n[:3].rstrip("-")}</span><span class="grow">{t}</span></a>' for n,t in idx)
    PAGES['index']=page('Mục lục','<main class="wrap stack" style="padding:2rem 1.5rem;gap:.7rem"><h1 class="t-h1">Hán Võ Quán — mockups</h1><p class="muted">Static HTML (Tailwind CDN + Google Fonts). Mở trong trình duyệt, đổi cỡ cửa sổ để xem responsive. Dùng <code>-fsL</code> để xem cỡ chữ L.</p>'+li+'</main>')
    for n,h in PAGES.items(): open(f'{OUT}/{n}.html','w').write(h)
    print(len(PAGES),'pages')
    for n in ('05a-audio-pair','08-visual-discrimination','06-pinyin-typing'):
        open(f'{OUT}/{n}-fsL.html','w').write(PAGES[n].replace('data-fs="m"','data-fs="l"'))
