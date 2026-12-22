"""Playwright mobile regression. Uses an isolated browser profile."""
import shutil
import sys
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv)>1 else "http://127.0.0.1:8123/capybara-games2/"
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(viewport={"width":390,"height":844},has_touch=True,is_mobile=True)
    page.set_default_timeout(4000)
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
    ev, tap = page.evaluate, page.tap
    page.goto(url)
    ev("""async()=>{
        const query = new URL(document.querySelector('script[type=module]').src).search
        const {M} = await import('./master.mjs'+query)
        if(document.title!==M.title || query!=='?v='+M.version) throw Error('release mismatch')
    }""")
    print(url,page.inner_text("#version"),flush=True)
    tap("#config")
    assert page.locator("#palette button").count()==24
    for i in range(4):
        ev("""i=>{document.querySelectorAll('nav button')[i].click()
        document.querySelectorAll('#palette button').forEach(b=>{
        b.click();if(b.getAttribute('aria-pressed')!=='true')throw Error('choice')})
        document.querySelectorAll('#palette button')[i+1].click()}""",i)
        page.wait_for_timeout(60)
    tap("#sound")
    ev("""()=>{for(const [id,v] of [['gain',1.5],['offset',80]]){
        let b=document.getElementById(id);b.value=v;b.dispatchEvent(new Event('input',{bubbles:true}))}}""")
    tap("#save")
    page.reload()
    tap("#config")
    assert not page.is_checked("#sound")
    assert page.input_value("#gain")=="1.5" and page.input_value("#offset")=="80"
    assert ev("JSON.parse(localStorage['capybara-games2.v1']).colors")==[1,2,3,4]
    tap("#save")
    # Capture a game instance only in this isolated test page.
    ev("""async()=>{const {Game}=await import('./game.mjs'+new URL(document.querySelector('script[type=module]').src).search)
    const step=Game.prototype.step
    Game.prototype.step=function(){window.run=this;step.call(this)}}""")
    page.context.set_offline(True)
    tap(".start")
    page.wait_for_function("window.run && run.t>.1")
    assert ev("run.h-run.y")==138
    cdp=page.context.new_cdp_session(page)
    def touch(kind,x=0,y=0):
        cdp.send("Input.dispatchTouchEvent",{"type":"touch"+kind,"touchPoints":[] if kind=="End" else [{"x":x,"y":y}]})
    touch("Start",40,300)
    touch("Move",100,240)
    touch("End")
    assert abs(ev("run.x")-285)<1
    before=ev("[run.x,run.y]")
    page.touchscreen.tap(250,500)
    assert before==ev("[run.x,run.y]")
    touch("Start",300,300)
    touch("Move",10,805)
    touch("End")
    assert ev("run.x===5 && run.y===run.h-5")
    for w,h in [(320,568),(360,640),(375,667),(430,932)]:
        page.set_viewport_size({"width":w,"height":h})
        page.wait_for_timeout(80)
        assert ev("""()=>{const elems=[...document.querySelector('header').children]
        document.querySelector('strong').textContent=document.querySelector('header b').textContent='1:00:00'
        return elems.every((e,i)=>e.scrollWidth<=e.clientWidth+1&&(!i||e.getBoundingClientRect().left>=elems[i-1].getBoundingClientRect().right-.1))
        &&document.body.scrollWidth<=innerWidth && document.querySelector('#field').getBoundingClientRect().bottom<=innerHeight+1}"""),w
    ev("run.shield=4;run.collect(1)")
    page.wait_for_timeout(110)
    assert page.locator("#levels div").nth(1).get_attribute("aria-label").endswith("1")
    page.wait_for_timeout(400)
    tap("#stop")
    page.wait_for_selector("#overlay")
    snapshot=ev("JSON.stringify(run)")
    page.wait_for_timeout(350)
    assert ev("JSON.stringify(run)")==snapshot
    tap("#action")
    page.wait_for_timeout(180)
    assert ev("JSON.stringify(run)")!=snapshot
    ev("window.dispatchEvent(new Event('pagehide'))")
    assert page.is_visible("#overlay")
    tap("#action")
    page.wait_for_function("run.t>1")
    ev("""()=>{run.life=1;run.shield=0;run.bullets.push({x:run.x,y:run.y,vx:0,vy:0,a:0,kind:0,spin:0,age:0})}""")
    page.wait_for_selector("#overlay")
    assert page.inner_text("#message")=="NEW BEST"
    best=page.inner_text("#overlay b")
    tap("#action")
    page.wait_for_function("run.life===3")
    ev("run.wave=6;run.lv.fill(5);run.next=0;run.shield=60;for(let i=0;i<800;i++)run.step()")
    assert ev("run.bullets.length")>100
    page.wait_for_timeout(450)
    tap("#stop");tap("#leave");tap("#action");tap("#leave");tap("#leave")
    page.context.set_offline(False)
    page.reload()
    assert page.inner_text("#home b")==best
    ev("localStorage['capybara-games2.v1']='{'")
    page.reload()
    assert page.inner_text("#home b")=="00:00"
    page.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}})")
    page.reload()
    tap("#config");tap("#reset");tap("#save");tap(".start")
    page.wait_for_function("document.querySelector('strong').innerText==='00:01'")
    assert not errors,errors
    print("Mobile browser checks passed",flush=True)
    browser.close()
