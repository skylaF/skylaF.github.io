(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();let H=null;function $(e){H&&H(e)}function P(e){H=e}function K(){const e=document.createElement("div");return e.className="nav-container",e.innerHTML=`
    <button class="nav-trigger" title="菜单">+</button>
    <div class="nav-menu">
      <button class="nav-item" data-page="home">过滤焦虑</button>
      <button class="nav-item" data-page="rules">规则管理</button>
      <button class="nav-item" data-page="history">焦虑历史</button>
      <button class="nav-item" data-page="report">焦虑报告</button>
      <button class="nav-item" data-page="import-export">导入导出</button>
    </div>
  `,e.querySelectorAll(".nav-item").forEach(t=>{t.addEventListener("click",()=>{$(t.dataset.page),e.querySelector(".nav-menu").classList.remove("active")})}),P(t=>{e.querySelectorAll(".nav-item").forEach(n=>{n.classList.toggle("active",n.dataset.page===t)})}),e}const V=["担心","害怕","焦虑","不安","愁","烦","困扰","纠结","迷茫","恐慌","紧张","压力","慌","受不了","撑不住","不够","太差","不满意","没信心","不自信","怎么办","万一","会不会","能不能","后悔","早知道","怪自己","失败","被拒绝","被批评","看不起","丢脸","出丑","难过","伤心","痛苦","绝望","无助","孤独","没对象","单身","失恋","分手","离婚","吵架","冷战","矛盾","误会","出轨","背叛","不被爱","不回复","不主动","讨厌","厌恶","恨","失眠","睡不着","做噩梦","没意思","没意义","没希望","没人","没钱","没时间","不如","比不上","落后","业绩","收入","考核","指标","裁员","被裁","失业","降薪","掉粉","没人看","还贷","房贷","负债","来不及","赶不上","不多了","不对劲","不正常","不顺利","出问题","犯错","搞砸","闯祸","惹麻烦","怕","丑","累","差","糟","穷","惨"],G=["真好","真棒","不错","顺利","成功","很好","很棒","太好","好棒","太棒","开心","快乐","幸福","美好","谢谢","感谢","感恩","晚安","早安","恭喜"];function Q(e){return e.includes(".*")||e.includes("^")||e.includes("$")||e.includes("+")||e.includes("?")||e.includes("[")||e.includes("(")||e.includes("|")}function W(e,t){return e.includes(t)}function Y(e,t){try{return new RegExp(t).test(e)}catch{return!1}}function R(e){return e.trim().length<2?!1:V.some(t=>e.includes(t))}function X(e){return G.some(t=>e.includes(t))}function Z(e,t){const n=e.filter(o=>o.severity>0).length,a=Math.max(1,n),s=e.reduce((o,r)=>o+(r.severity||0),0);let i=0;for(const o of e)for(const r of o.matchedPatterns){const d=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),c=(t.match(new RegExp(d,"g"))||[]).length;i+=1+Math.max(0,c-1)*.5}const l=a*.4+s*.4+i*.2;return Math.round(l*10)/10}function ee(e,t){var a;const n=((a=t.intensity)==null?void 0:a.levels)||[];for(const s of n)if(e<s.threshold)return s;return n.length>0?n[n.length-1]:{id:"moderate",name:"中度",threshold:999,messagePrefix:"🧐",action:"guide"}}function te(e,t){const n=[];for(const i of t.dimensions)for(const l of i.values){const o=[];for(const r of l.patterns)Q(r)?Y(e,r)&&o.push(r):W(e,r)&&o.push(r);o.length>0&&n.push({dimensionId:i.id,dimensionName:i.name,valueId:l.id,valueName:l.name,matchedPatterns:o,severity:l.severity||1,messages:l.messages||{},message:l.message||"",intercept:l.intercept})}const a=n.some(i=>i.intercept),s=Z(n,e);return{intercepted:a,matches:n,intensity:s}}const J={version:2,intensity:{levels:[{id:"mild",name:"轻度",threshold:1,messagePrefix:"💡 小提醒：",action:"remind"},{id:"moderate",name:"中度",threshold:2.5,messagePrefix:"🤔 注意到你在：",action:"guide"},{id:"severe",name:"重度",threshold:1/0,messagePrefix:"❤️ 请停下来：",action:"intervene"}]},dimensions:[{id:"time",name:"时间",description:"焦虑涉及的时间维度",values:[{id:"past",name:"过去",severity:1,messages:{mild:"这件事已经过去了。",moderate:"这件事已经过去了，你无法回到过去改变它。",severe:"反复回想过去只会消耗你的能量，把注意力放在当下能做的事情上。"},intercept:!0,type:"keyword",patterns:["昨天","前天","上周","上个月","去年","以前","曾经","之前","上次","刚才","当时","那时","后悔","早知道","要是…就好了","当初就不该","我怎么就","真不该","悔不当初","想起来就","如果当时","要是我","我当时应该","我当时怎么会"]},{id:"future",name:"未来",severity:1,messages:{mild:"未来还没有到来。",moderate:"你担心的事情大概率不会发生。",severe:"过度担忧未来会让你失去当下的力量。回到现在，你能做的比想象中多。"},intercept:!0,type:"keyword",patterns:["担心","害怕","怕","恐怕","万一","明天","下周","下个月","明年","以后","将来","未来","到时候","可能会","也许会","说不定会","会不会","能不能","有没有可能","要是…怎么办","如果…怎么办","万一…怎么办","到时候…怎么办"]},{id:"present",name:"现在",severity:0,messages:{mild:"",moderate:"",severe:""},intercept:!1,type:"keyword",patterns:["正在","此刻","当下","目前"]}]},{id:"subject",name:"主体",description:"焦虑涉及的主体是谁",values:[{id:"others_mark",name:"涉及他人",severity:0,messages:{mild:"",moderate:"",severe:""},intercept:!1,type:"keyword",patterns:["他","她"]},{id:"others",name:"他人问题",severity:1,messages:{mild:"你无法控制别人的想法。",moderate:"别人的想法和行为不在你的控制范围内。",severe:"把注意力从别人身上放回自己能做的事情上。你只能改变自己。"},intercept:!0,type:"keyword",patterns:["他们","别人","老板","同事","朋友","家人","领导","客户","老师","同学","这个人","那个人"]},{id:"fate",name:"上天/环境",severity:1,messages:{mild:"有些事情超出我们的控制。",moderate:"接受不可控，也是一种力量。",severe:"与其担忧无法改变的大环境，不如关注自己能做的小事情。"},intercept:!0,type:"keyword",patterns:["命运","老天","天意","运气","命中注定","天灾","意外","行情","市场","大环境","经济"]},{id:"self",name:"自己",severity:0,messages:{mild:"",moderate:"",severe:""},intercept:!1,type:"keyword",patterns:["我","自己","本人"]}]},{id:"outcome",name:"结果/状态",description:"焦虑涉及的事情结果评价",values:[{id:"negative",name:"负面评价",severity:1.5,messages:{mild:"这只是一个暂时的评价。",moderate:"对结果的负面评价往往是暂时的。",severe:"即使结果不如意，也不代表你不行。这只是过程中的一步。"},intercept:!0,type:"pattern",patterns:[".*都不行",".*做得不行",".*能力不行",".*成绩不行",".*就是不行","什么都不行",".*不好",".*很少",".*太差",".*不满意","没.*做.*好","出单.*少","生意.*不行","不合适",".*薪资.*[少低]",".*工资.*[少低]",".*待遇.*差",".*薪水.*[少低]",".*阅读量.*[少低差]",".*流量.*[少低差]",".*粉丝.*[少低]",".*涨粉.*[少慢]"]}]},{id:"control",name:"控制感",description:"对失控感的焦虑",values:[{id:"loss_of_control",name:"失控感",severity:1.5,messages:{mild:"你其实有更多选择。",moderate:"失控感是焦虑的主要来源，试着找到你能控制的部分。",severe:"当感觉一切都失去控制时，先从呼吸开始，找回对当下的掌控。"},intercept:!0,type:"keyword",patterns:["必须","不得不","被迫","别无选择","没办法","只能这样","没得选","控制不了","无法控制","身不由己","由不得我"]}]},{id:"perfectionism",name:"完美主义",description:"对犯错和不完美的焦虑",values:[{id:"perfection",name:"完美倾向",severity:1,messages:{mild:"完美是一种幻想。",moderate:'追求完美会让人永远不满足。允许自己做一个"够好"的人。',severe:"完美主义不是优点，而是枷锁。完成比完美更重要。"},intercept:!0,type:"keyword",patterns:["完美","无可挑剔","完美主义","不够完美","不能出错","不能犯错","必须完美","零失误","不能有瑕疵"]}]},{id:"catastrophizing",name:"灾难化思维",description:"把事情往最坏方向想象的倾向",values:[{id:"catastrophe",name:"灾难化",severity:2,messages:{mild:"事情没有那么糟。",moderate:"你在想象最坏的情况，但事实往往没有那么糟糕。",severe:"灾难化的想法会让你陷入恐慌。停下来，看看实际发生了什么。"},intercept:!0,type:"keyword",patterns:["完蛋了","没救了","死定了","天塌了","彻底完了","全毁了","一切都完了","世界末日","无法承受","受不了了","活不下去了","撑不住了"]}]},{id:"comparison",name:"社会比较",description:"与他人比较产生的焦虑",values:[{id:"social_compare",name:"与他人比较",severity:1,messages:{mild:"每个人都有自己的节奏。",moderate:"比较是偷走快乐的贼。你看到的是别人的光鲜，看不到他们的艰难。",severe:"过度比较会让你忽视自己的独特价值。你不需要比别人好，你只需要做自己。"},intercept:!0,type:"pattern",patterns:["比.*差","不如.*","比不上","落后","比不上别人","别人都","人家都","为什么别人","别人比我","所有人都比我"]}]},{id:"responsibility",name:"责任边界",description:"过度承担责任的焦虑",values:[{id:"over_responsibility",name:"过度自责",severity:1,messages:{mild:"不需要把一切都归咎于自己。",moderate:"不是所有事情都是你的责任。学会分清什么是你的，什么是别人的。",severe:"过度承担责任会让你不堪重负。有些事情真的不是你的错。"},intercept:!0,type:"keyword",patterns:["都怪我","都是我的错","是我的责任","全赖我","是我不好","都是因为我","对不起大家","怪我不好","是我害了"]}]},{id:"self_worth",name:"自我价值",description:"对自身价值的焦虑",values:[{id:"worthlessness",name:"自我否定",severity:2,messages:{mild:"你值得被善待。",moderate:'你不需要"有用"才有价值。你的存在本身就是价值。',severe:"对自己的负面评价往往是扭曲的。你远比想象中更好。"},intercept:!0,type:"pattern",patterns:["我就是个废物","我没用","我什么都做不好","我真差劲","我一无是处","我毫无价值","我不配","我不值得","我是个失败者","找不到人生意义","不知道人生有什么意义","找不到意义","人生没有目标","找不到目标"]}]},{id:"certainty",name:"确定性需求",description:"过度寻求确定性的焦虑",values:[{id:"need_certainty",name:"寻求确定",severity:1,messages:{mild:"不确定性是生活的一部分。",moderate:"没有人能给你100%的保证。学会与不确定性共处。",severe:"过度寻求确定性会让你陷入焦虑的循环。信任自己有应对未知的能力。"},intercept:!0,type:"pattern",patterns:["能不能保证","能保证.*吗","确定.*吗","肯定.*吗","有没有可能","到底会不会","确定一定以及肯定"]}]},{id:"bw_thinking",name:"非黑即白",description:"极端化的二元思维",values:[{id:"black_white",name:"极端化",severity:1,messages:{mild:"事情很少是非黑即白的。",moderate:"非黑即白的思维方式会让你看不到中间的可能性。",severe:'世界上很少有绝对的"彻底完了"。你只是遇到了一个困难。'},intercept:!0,type:"pattern",patterns:["彻底完了","彻底失败","根本不是","完全不","一点都不","一点也","完全不行","彻底没希望"]}]},{id:"overgeneralization",name:"以偏概全",description:"把个别事件推广到整体的倾向",values:[{id:"overgeneral",name:"过度推广",severity:1,messages:{mild:"一次不等于永远。",moderate:"不要用一次的经历定义所有的事情。",severe:'"总是"和"从来"往往不是事实。这只是你当下的感受，不是永恒的真相。'},intercept:!0,type:"keyword",patterns:["总是这样","每次都这样","从来都","没有一次","永远都","个个都","次次都","回回都"]}]}]},N={rules:"anxiety_filter_rules",history:"anxiety_filter_history"};function b(){try{const e=localStorage.getItem(N.rules);if(e){const t=JSON.parse(e);if(t.intensity)return t}}catch(e){console.warn("Failed to load rules from localStorage:",e)}return JSON.parse(JSON.stringify(J))}function y(e){try{localStorage.setItem(N.rules,JSON.stringify(e))}catch(t){console.warn("Failed to save rules:",t)}}function w(){try{const e=localStorage.getItem(N.history);if(e)return JSON.parse(e)}catch(e){console.warn("Failed to load history:",e)}return[]}function O(e){try{localStorage.setItem(N.history,JSON.stringify(e))}catch(t){console.warn("Failed to save history:",t)}}function se(e){const t=w();return t.unshift(e),O(t),t}function ne(e,t){const n=w(),a=n.findIndex(s=>s.id===e);return a!==-1&&(n[a]={...n[a],...t},O(n)),n}function ae(){O([])}function ie(){y(JSON.parse(JSON.stringify(J)))}function B(e,t={}){try{const n=JSON.parse(localStorage.getItem("anxiety_filter_misreports")||"[]");n.push({id:crypto.randomUUID(),originalInput:e,timestamp:new Date().toISOString(),filterResult:t}),localStorage.setItem("anxiety_filter_misreports",JSON.stringify(n))}catch(n){console.warn("Failed to save misreport:",n)}}function re(){try{const e=localStorage.getItem("anxiety_filter_misreports");if(e)return JSON.parse(e)}catch(e){console.warn("Failed to load misreports:",e)}return[]}let g=null,M=null;function T(e){e.innerHTML=`
    <div class="page home-page">
      <div class="title-wrapper">
        <h1 class="home-title">焦虑过滤器</h1>
        <div class="title-tooltip" data-fulltext="焦虑上头的时候人类被焦虑控制，但是并不是所有焦虑都真实，您可以在理智占据主导地位的时候制定规则过滤不必要的焦虑，拯救焦虑的自己"></div>
      </div>
      <div class="input-wrapper">
        <textarea class="home-input" placeholder="写下让你焦虑的事情..." rows="6"></textarea>
      </div>
      <button class="filter-btn">过滤</button>
      <div class="result-area" style="display:none;"></div>
    </div>
  `,g=new AbortController;const t=g.signal,n=e.querySelector(".home-input"),a=e.querySelector(".filter-btn"),s=e.querySelector(".result-area"),i=e.querySelector(".title-wrapper"),l=e.querySelector(".title-tooltip");let o=null,r=0;const d=l.dataset.fulltext||"";i.addEventListener("mouseenter",()=>{o||l.textContent.length>0||(r=0,o=setInterval(()=>{r<d.length?(l.textContent=d.slice(0,r+1),r++):(clearInterval(o),o=null)},40))},{signal:t}),i.addEventListener("mouseleave",()=>{o&&(clearInterval(o),o=null),r=0,l.textContent=""},{signal:t});function c(){const m=n.value.trim();if(!m)return;const p=b(),v=te(m,p),f={id:crypto.randomUUID(),input:m,timestamp:new Date().toISOString(),result:{intercepted:v.intercepted,matches:v.matches,intensity:v.intensity,overridden:!1}};se(f),M=f.id,s.style.display="block",me(s,v,m)}a.addEventListener("click",c,{signal:t}),n.addEventListener("keydown",m=>{m.key==="Enter"&&!m.shiftKey&&(m.preventDefault(),c())},{signal:t})}function oe(){g&&(g.abort(),g=null),M=null}function le(e,t){return(e.messages||{})[t]||e.message||""}function de(e,t,n){const a=t.matches.filter(d=>d.intercept),s=t.intensity,i=b(),l=ee(s,i);e.innerHTML=`
    <div class="result-card intercepted">
      <div class="result-icon">${l.messagePrefix}</div>
      <div class="result-title intercepted intensity-${l.id}">
        ${l.name}焦虑 · 强度 ${s}
      </div>
      <div class="result-sub">以下是一些相关的提醒：</div>
      <div class="match-list">
        ${a.map(d=>`
          <div class="match-item">
            <div class="match-header">${d.dimensionName} · ${d.valueName}</div>
            <div class="match-value">匹配: ${d.matchedPatterns.join(", ")}</div>
            <div class="match-message">${le(d,l.id)}</div>
          </div>
        `).join("")}
      </div>
      <div class="result-actions">
        <button class="override-btn">放行 · 这是真实焦虑</button>
        <button class="misreport-btn">反馈误报</button>
      </div>
    </div>
  `,e.querySelector(".override-btn").addEventListener("click",()=>{M&&ne(M,{result:{intercepted:t.intercepted,matches:t.matches,intensity:t.intensity,overridden:!0}}),e.innerHTML=`
      <div class="result-card pass">
        <div class="result-icon">💚</div>
        <div class="result-title pass">这看起来是一个值得关注的焦虑</div>
        <div class="result-sub">即使在过滤中检测到了一些相关维度，这个焦虑对你来说是有意义的。</div>
      </div>
    `}),e.querySelector(".misreport-btn").addEventListener("click",()=>{B(n,{decision:"intercepted",intensity:t.intensity,intensityLevel:l.id,matches:t.matches.map(d=>({dimensionName:d.dimensionName,valueName:d.valueName,matchedPatterns:d.matchedPatterns,intercept:d.intercept,severity:d.severity}))}),e.innerHTML=`
      <div class="result-card pass">
        <div class="result-icon">🙏</div>
        <div class="result-title pass">感谢你的反馈</div>
        <div class="result-sub">已记录误报信息，可以反馈给开发者哦。</div>
      </div>
    `})}function ce(e,t){for(const n of e)if(n.intercept)for(const a of n.matchedPatterns){if(/[.*+?^${}()|[\]\\]/.test(a))return!1;const s=t.indexOf(a);if(s<=0)return!1;const i=t[s-1];if(i!=="不"&&i!=="没"&&i!=="别")return!1}return e.some(n=>n.intercept)}function h(e,t,n,a){const s=document.createElement("div");s.className="result-actions",s.style.cssText="margin-top:12px;display:flex;gap:8px;justify-content:center;";const i=document.createElement("button");i.className="misreport-btn",i.textContent="反馈误报",i.addEventListener("click",()=>{B(t,{decision:n,intensity:a.intensity,intensityLevel:null,matches:a.matches.map(l=>({dimensionName:l.dimensionName,valueName:l.valueName,matchedPatterns:l.matchedPatterns,intercept:l.intercept,severity:l.severity}))}),e.innerHTML=`
      <div class="result-card pass">
        <div class="result-icon" style="margin-bottom:8px;">🙏</div>
        <div class="result-title pass">感谢你的反馈</div>
        <div class="result-sub">已记录误报信息，可以反馈给开发者哦。</div>
      </div>
    `}),s.appendChild(i),e.querySelector(".result-card").appendChild(s)}function me(e,t,n){if(t.intercepted){if(n.length<4&&!R(n)){e.innerHTML=`
        <div class="result-card" style="background:var(--bg-card);border:1px solid var(--border);">
          <div class="result-icon" style="margin-bottom:8px;">🤔</div>
          <div class="result-title" style="font-size:1.1rem;font-weight:500;margin-bottom:4px;color:var(--text-secondary);">这看起来不像是一个明确的焦虑</div>
          <div class="result-sub" style="color:var(--text-muted);font-size:0.9rem;">试着描述一下具体在担心什么，焦虑通常伴随着对未来的担忧或对过去的纠结。</div>
        </div>
      `,h(e,n,"intercepted_short",t);return}if(ce(t.matches,n)){e.innerHTML=`
        <div class="result-card" style="background:var(--bg-card);border:1px solid var(--border);">
          <div class="result-icon" style="margin-bottom:8px;">🤔</div>
          <div class="result-title" style="font-size:1.1rem;font-weight:500;margin-bottom:4px;color:var(--text-secondary);">这看起来不像是一个明确的焦虑</div>
          <div class="result-sub" style="color:var(--text-muted);font-size:0.9rem;">试着描述一下具体在担心什么，焦虑通常伴随着对未来的担忧或对过去的纠结。</div>
        </div>
      `,h(e,n,"intercepted_negated",t);return}de(e,t,n);return}if(R(n)){e.innerHTML=`
      <div class="result-card pass">
        <div class="result-icon">💚</div>
        <div class="result-title pass">这看起来是一个值得关注的焦虑</div>
        <div class="result-sub">这个焦虑可能值得你认真对待，关注它、理解它。</div>
      </div>
    `,h(e,n,"passed_as_anxiety",t);return}if(X(n)||n.trim().length<3){e.innerHTML=`
      <div class="result-card" style="background:var(--bg-card);border:1px solid var(--border);">
        <div class="result-icon" style="margin-bottom:8px;">🤔</div>
        <div class="result-title" style="font-size:1.1rem;font-weight:500;margin-bottom:4px;color:var(--text-secondary);">这看起来不像是一个明确的焦虑</div>
        <div class="result-sub" style="color:var(--text-muted);font-size:0.9rem;">试着描述一下具体在担心什么，焦虑通常伴随着对未来的担忧或对过去的纠结。</div>
      </div>
    `,h(e,n,"not_anxiety",t);return}e.innerHTML=`
    <div class="result-card" style="background:var(--bg-card);border:1px solid var(--border);">
      <div class="result-icon" style="margin-bottom:8px;">🤷</div>
      <div class="result-title" style="font-size:1.1rem;font-weight:500;margin-bottom:4px;color:var(--text-secondary);">对这个内容不好判断</div>
      <div class="result-sub" style="color:var(--text-muted);font-size:0.9rem;">这个内容没有被识别为明确的焦虑，但也不一定是无意义的。你可以再具体描述一下你的感受或担忧。</div>
    </div>
  `,h(e,n,"uncertain",t)}let x=null;function ue(e){e.innerHTML=`
    <div class="page">
      <div class="page-header">
        <button class="back-btn" data-action="back">← 返回</button>
        <h2 class="page-title">规则管理</h2>
      </div>
      <div id="rules-content"></div>
      <div class="settings-section">
        <h3>危险操作</h3>
        <p>将所有规则重置为默认值，此操作不可撤销。</p>
        <button class="danger-btn" data-action="reset">重置为默认规则</button>
      </div>
    </div>
  `,x=new AbortController;const t=x.signal,n=e.querySelector("#rules-content");let a=b();function s(){a=b(),ve(n,a)}e.addEventListener("click",i=>{const l=i.target.dataset.action;if(l)switch(l){case"back":$("home");break;case"reset":C("重置规则","确定要将所有规则重置为默认值吗？此操作不可撤销。",()=>{ie(),s()});break;case"toggle-dim":{if(i.target.closest(".icon-btn"))return;const o=i.target.closest(".dimension-card");if(!o)return;const r=o.querySelector(".dimension-body");r.style.display=r.style.display==="none"?"block":"none";break}case"edit-dim":{const o=i.target.closest(".dimension-card");if(!o)return;const r=parseInt(o.dataset.dimIndex);ye(a,r,()=>{y(a),s()});break}case"delete-dim":{const o=i.target.closest(".dimension-card");if(!o)return;const r=parseInt(o.dataset.dimIndex);C("删除维度",`确定要删除维度"${a.dimensions[r].name}"吗？`,()=>{a.dimensions.splice(r,1),y(a),s()});break}case"edit-val":{const o=i.target.closest(".dimension-card"),r=i.target.closest(".value-card");if(!o||!r)return;const d=parseInt(o.dataset.dimIndex),c=parseInt(r.dataset.valIndex);he(a,d,c,()=>{y(a),s()});break}case"delete-val":{const o=i.target.closest(".dimension-card"),r=i.target.closest(".value-card");if(!o||!r)return;const d=parseInt(o.dataset.dimIndex),c=parseInt(r.dataset.valIndex),m=a.dimensions[d].values[c].name;C("删除值",`确定要删除值"${m}"吗？`,()=>{a.dimensions[d].values.splice(c,1),y(a),s()});break}case"add-pattern":{const o=i.target.closest(".dimension-card"),r=i.target.closest(".value-card");if(!o||!r)return;const d=parseInt(o.dataset.dimIndex),c=parseInt(r.dataset.valIndex),m=prompt("输入新模式（支持正则表达式）：");m&&m.trim()&&(a.dimensions[d].values[c].patterns.push(m.trim()),y(a),s());break}case"remove-pattern":{const o=i.target.closest(".dimension-card"),r=i.target.closest(".value-card");if(!o||!r)return;const d=parseInt(o.dataset.dimIndex),c=parseInt(r.dataset.valIndex),m=parseInt(i.target.dataset.patternIndex);a.dimensions[d].values[c].patterns.splice(m,1),y(a),s();break}case"add-value":{const o=i.target.closest(".dimension-card");if(!o)return;const r=parseInt(o.dataset.dimIndex);be(a,r,()=>{y(a),s()});break}case"add-dim":fe(a,()=>{y(a),s()});break}},{signal:t}),s()}function pe(){x&&(x.abort(),x=null)}function ve(e,t){e.innerHTML=t.dimensions.map((n,a)=>`
    <div class="dimension-card" data-dim-index="${a}">
      <div class="dimension-header" data-action="toggle-dim">
        <div>
          <div class="dimension-name">${u(n.name)}</div>
          <div class="dimension-desc">${u(n.description||"")}</div>
        </div>
        <div class="dimension-actions">
          <button class="icon-btn" data-action="edit-dim" title="编辑维度">✏</button>
          <button class="icon-btn danger" data-action="delete-dim" title="删除维度">✕</button>
        </div>
      </div>
      <div class="dimension-body" style="display:none;">
        ${n.values.map((s,i)=>{var l,o,r;return`
          <div class="value-card" data-val-index="${i}">
            <div class="value-header">
              <div>
                <span class="value-name">${u(s.name)}</span>
                ${s.severity!==void 0?`<span class="severity-badge severity-${s.severity}">${["仅标记","轻度","中度","重度"][s.severity]||"轻度"}</span>`:s.intercept?'<span class="intercept-badge">拦截</span>':'<span class="intercept-badge" style="background:var(--pass-light);color:var(--pass);">放行</span>'}
              </div>
              <div class="dimension-actions">
                <button class="icon-btn" data-action="edit-val" title="编辑值">✏</button>
                <button class="icon-btn danger" data-action="delete-val" title="删除值">✕</button>
              </div>
            </div>
            ${(l=s.messages)!=null&&l.mild?`<div class="value-message">轻度: ${u(s.messages.mild)}</div>`:s.message?`<div class="value-message">${u(s.message)}</div>`:""}
            ${(o=s.messages)!=null&&o.moderate?`<div class="value-message">中度: ${u(s.messages.moderate)}</div>`:""}
            ${(r=s.messages)!=null&&r.severe?`<div class="value-message">重度: ${u(s.messages.severe)}</div>`:""}
            <div class="patterns-list">
              ${s.patterns.map((d,c)=>`
                <span class="pattern-tag">
                  ${u(d)}
                  <span class="remove" data-action="remove-pattern" data-pattern-index="${c}">×</span>
                </span>
              `).join("")}
            </div>
            <button class="add-btn" data-action="add-pattern">+ 添加模式</button>
          </div>
        `}).join("")}
        <button class="add-btn" data-action="add-value">+ 添加值</button>
      </div>
    </div>
  `).join("")+`
    <button class="dimension-add-btn" data-action="add-dim">+ 添加维度</button>
  `}function u(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML}function L(e){const t=document.createElement("div");t.className="modal-overlay",t.innerHTML=`<div class="modal">${e}</div>`,document.body.appendChild(t);const n=()=>t.remove();return t.addEventListener("click",s=>{s.target===t&&n()}),t.querySelector(".modal").querySelectorAll('[data-action="cancel"]').forEach(s=>{s.addEventListener("click",n)}),{overlay:t,close:n}}function C(e,t,n){const{overlay:a,close:s}=L(`
    <h3>${u(e)}</h3>
    <p>${u(t)}</p>
    <div class="modal-actions">
      <button class="modal-btn secondary" data-action="cancel">取消</button>
      <button class="modal-btn primary">确认</button>
    </div>
  `);a.querySelector(".modal-btn.primary").addEventListener("click",()=>{s(),n()})}function ye(e,t,n){const a=e.dimensions[t],{overlay:s,close:i}=L(`
    <h3>编辑维度</h3>
    <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px;">
      <input class="form-input" id="modal-dim-name" value="${u(a.name)}" placeholder="维度名称">
      <input class="form-input" id="modal-dim-desc" value="${u(a.description||"")}" placeholder="维度描述（可选）">
    </div>
    <div class="modal-actions">
      <button class="modal-btn secondary" data-action="cancel">取消</button>
      <button class="modal-btn primary">保存</button>
    </div>
  `);s.querySelector(".modal-btn.primary").addEventListener("click",()=>{const l=s.querySelector("#modal-dim-name"),o=s.querySelector("#modal-dim-desc"),r=l.value.trim();if(!r){l.focus();return}a.name=r,a.description=o.value.trim(),i(),n()})}function fe(e,t){const{overlay:n,close:a}=L(`
    <h3>添加维度</h3>
    <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px;">
      <input class="form-input" id="modal-dim-name" placeholder="维度名称">
      <input class="form-input" id="modal-dim-desc" placeholder="维度描述（可选）">
    </div>
    <div class="modal-actions">
      <button class="modal-btn secondary" data-action="cancel">取消</button>
      <button class="modal-btn primary">添加</button>
    </div>
  `);n.querySelector(".modal-btn.primary").addEventListener("click",()=>{const s=n.querySelector("#modal-dim-name"),i=n.querySelector("#modal-dim-desc"),l=s.value.trim();if(!l){s.focus();return}e.dimensions.push({id:"dim_"+Date.now(),name:l,description:i.value.trim(),values:[]}),a(),t()})}function be(e,t,n){const{overlay:a,close:s}=L(`
    <h3>添加值</h3>
    <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px;">
      <div>
        <label class="form-label">值名称 <span class="hint">必填，描述这个值对应的焦虑类型</span></label>
        <input class="form-input" id="modal-val-name" placeholder="例如：能力否定、人际关系">
      </div>

      <div>
        <label class="form-label">匹配模式 <span class="hint">按逗号分隔，支持关键词和正则</span></label>
        <input class="form-input" id="modal-val-patterns" placeholder="例如：.*不行, 不好, 太差">
        <div class="regex-help">
          <details>
            <summary>正则表达式说明</summary>
            <div>
              <code>关键词</code> — 直接填写文字即可精确匹配<br>
              <code>.*不行</code> — 匹配"什么都<em>不行</em>"、"做得<em>不行</em>"等<br>
              <code>.*[少低]</code> — 匹配"<em>少</em>"或"<em>低</em>"结尾的内容<br>
              <code>担心.*失败</code> — 匹配同时包含"担心"和"失败"的句子
            </div>
          </details>
        </div>
      </div>

      <div>
        <label class="form-label">严重程度 <span class="hint">决定拦截行为和强度评分</span></label>
        <div class="severity-options">
          <label><input type="radio" name="modal-severity" value="0"> 仅标记</label>
          <label><input type="radio" name="modal-severity" value="1" checked> 轻度</label>
          <label><input type="radio" name="modal-severity" value="2"> 中度</label>
          <label><input type="radio" name="modal-severity" value="3"> 重度</label>
        </div>
      </div>

      <div>
        <label class="form-label">分级提示消息 <span class="hint">可选，根据强度等级自动选择</span></label>
        <div class="msg-inputs">
          <input class="form-input" id="modal-msg-mild" placeholder="轻度提示（强度轻度时显示）">
          <input class="form-input" id="modal-msg-moderate" placeholder="中度提示（强度中度时显示）">
          <input class="form-input" id="modal-msg-severe" placeholder="重度提示（强度重度时显示）">
        </div>
      </div>
    </div>
    <div class="modal-actions">
      <button class="modal-btn secondary" data-action="cancel">取消</button>
      <button class="modal-btn primary">添加</button>
    </div>
  `);a.querySelector(".modal-btn.primary").addEventListener("click",()=>{const i=a.querySelector("#modal-val-name"),l=i.value.trim();if(!l){i.focus();return}const o=parseInt(a.querySelector('input[name="modal-severity"]:checked').value),r=a.querySelector("#modal-val-patterns").value.trim(),d=r?r.split(/[,，\s]+/).map(f=>f.trim()).filter(Boolean):[],c=a.querySelector("#modal-msg-mild").value.trim(),m=a.querySelector("#modal-msg-moderate").value.trim(),p=a.querySelector("#modal-msg-severe").value.trim(),v={};c&&(v.mild=c),m&&(v.moderate=m),p&&(v.severe=p),e.dimensions[t].values.push({id:"val_"+Date.now(),name:l,patterns:d,severity:o,intercept:o>0,messages:Object.keys(v).length>0?v:{}}),s(),n()})}function he(e,t,n,a){var o,r,d;const s=e.dimensions[t].values[n],{overlay:i,close:l}=L(`
    <h3>编辑值</h3>
    <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px;">
      <div>
        <label class="form-label">值名称 <span class="hint">必填，描述这个值对应的焦虑类型</span></label>
        <input class="form-input" id="modal-val-name" value="${u(s.name)}" placeholder="例如：能力否定、人际关系">
      </div>

      <div>
        <label class="form-label">匹配模式 <span class="hint">按逗号分隔，支持关键词和正则</span></label>
        <input class="form-input" id="modal-val-patterns" value="${u(s.patterns.join(", "))}" placeholder="例如：.*不行, 不好, 太差">
        <div class="regex-help">
          <details>
            <summary>正则表达式说明</summary>
            <div>
              <code>关键词</code> — 直接填写文字即可精确匹配<br>
              <code>.*不行</code> — 匹配"什么都<em>不行</em>"、"做得<em>不行</em>"等<br>
              <code>.*[少低]</code> — 匹配"<em>少</em>"或"<em>低</em>"结尾的内容<br>
              <code>担心.*失败</code> — 匹配同时包含"担心"和"失败"的句子
            </div>
          </details>
        </div>
      </div>

      <div>
        <label class="form-label">严重程度 <span class="hint">决定拦截行为和强度评分</span></label>
        <div class="severity-options">
          <label><input type="radio" name="modal-severity" value="0" ${s.severity===0?"checked":""}> 仅标记</label>
          <label><input type="radio" name="modal-severity" value="1" ${s.severity===void 0||s.severity===1?"checked":""}> 轻度</label>
          <label><input type="radio" name="modal-severity" value="2" ${s.severity===2?"checked":""}> 中度</label>
          <label><input type="radio" name="modal-severity" value="3" ${s.severity===3?"checked":""}> 重度</label>
        </div>
      </div>

      <div>
        <label class="form-label">分级提示消息 <span class="hint">可选，根据强度等级自动选择</span></label>
        <div class="msg-inputs">
          <input class="form-input" id="modal-msg-mild" value="${u(((o=s.messages)==null?void 0:o.mild)||"")}" placeholder="轻度提示（强度轻度时显示）">
          <input class="form-input" id="modal-msg-moderate" value="${u(((r=s.messages)==null?void 0:r.moderate)||"")}" placeholder="中度提示（强度中度时显示）">
          <input class="form-input" id="modal-msg-severe" value="${u(((d=s.messages)==null?void 0:d.severe)||"")}" placeholder="重度提示（强度重度时显示）">
        </div>
      </div>
    </div>
    <div class="modal-actions">
      <button class="modal-btn secondary" data-action="cancel">取消</button>
      <button class="modal-btn primary">保存</button>
    </div>
  `);i.querySelector(".modal-btn.primary").addEventListener("click",()=>{const c=i.querySelector("#modal-val-name"),m=c.value.trim();if(!m){c.focus();return}s.name=m,s.severity=parseInt(i.querySelector('input[name="modal-severity"]:checked').value),s.intercept=s.severity>0;const p=i.querySelector("#modal-val-patterns").value.trim();s.patterns=p?p.split(/[,，\s]+/).map(U=>U.trim()).filter(Boolean):[];const v=i.querySelector("#modal-msg-mild").value.trim(),f=i.querySelector("#modal-msg-moderate").value.trim(),A=i.querySelector("#modal-msg-severe").value.trim();s.messages={},v&&(s.messages.mild=v),f&&(s.messages.moderate=f),A&&(s.messages.severe=A),l(),a()})}let k=null;function ge(e){e.innerHTML=`
    <div class="page">
      <div class="page-header">
        <button class="back-btn" data-action="back">← 返回</button>
        <h2 class="page-title">焦虑历史</h2>
      </div>
      <div id="history-content"></div>
    </div>
  `,k=new AbortController;const t=k.signal,n=e.querySelector("#history-content");function a(){const s=w();ke(n,s)}e.addEventListener("click",s=>{const i=s.target.dataset.action;if(i)switch(i){case"back":$("home");break;case"clear-history":ae(),a();break}},{signal:t}),a()}function xe(){k&&(k.abort(),k=null)}function ke(e,t){if(t.length===0){e.innerHTML=`
      <div class="empty-state">
        <div class="icon">📝</div>
        <p>还没有记录过焦虑</p>
      </div>
    `;return}const n=[...t].sort((a,s)=>new Date(s.timestamp)-new Date(a.timestamp));e.innerHTML=`
    <button class="danger-btn" data-action="clear-history" style="margin-bottom:16px;">清空所有历史</button>
    <div class="history-list">
      ${n.map(a=>Se(a)).join("")}
    </div>
  `}function Se(e){const{input:t,timestamp:n,result:a}=e,s=a&&a.intercepted,i=a&&a.overridden;let l,o;s?i?(l="overridden",o="已放行"):(l="intercepted",o="被拦截"):(l="pass",o="通过");const r=a&&a.matches&&s&&!i?`<div class="history-matches">
        ${a.matches.filter(d=>d.intercept).map(d=>`
          <span class="history-match-tag">${E(d.dimensionName)} · ${E(d.valueName)}</span>
        `).join("")}
      </div>`:"";return`
    <div class="history-item">
      <div class="history-content">${E(t)}</div>
      <div class="history-meta">
        <span>${new Date(n).toLocaleString()}</span>
        <span class="history-status ${l}">${o}</span>
      </div>
      ${r}
    </div>
  `}function E(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML}let S=null;function Ie(e){e.innerHTML=`
    <div class="page">
      <div class="page-header">
        <button class="back-btn" data-action="back">← 返回</button>
        <h2 class="page-title">焦虑报告</h2>
      </div>
      <div id="report-content"></div>
    </div>
  `,S=new AbortController;const t=S.signal,n=e.querySelector("#report-content");function a(){const s=w();Le(n,s)}e.addEventListener("click",s=>{const i=s.target.dataset.action;if(i)switch(i){case"back":$("home");break}},{signal:t}),a()}function $e(){S&&(S.abort(),S=null)}function we(e){const t=e.length;let n=0,a=0,s=0;const i={},l=[];for(const r of e){const d=r.result||{};if(d.intercepted){if(a++,d.overridden&&(s++,l.push(r)),d.matches){const c=new Set;for(const m of d.matches){const p=m.dimensionId||m.dimensionName;c.has(p)||(c.add(p),i[p]||(i[p]={name:m.dimensionName,count:0}),i[p].count++)}}}else n++}const o=t>0?Math.round(a/t*100):0;return{total:t,pass:n,intercepted:a,overridden:s,interceptedPercent:o,dimensionHits:Object.values(i),overriddenRecords:l,totalIntercepted:a}}function Le(e,t){if(t.length===0){e.innerHTML=`
      <div class="empty-state">
        <div class="icon">📊</div>
        <p>还没有足够的记录来生成报告</p>
      </div>
    `;return}const n=we(t);e.innerHTML=`
    <div class="report-grid">
      <div class="report-card">
        <div class="report-number">${n.total}</div>
        <div class="report-label">总记录数</div>
      </div>
      <div class="report-card">
        <div class="report-number">${n.intercepted}</div>
        <div class="report-label">拦截次数 (${n.interceptedPercent}%)</div>
      </div>
      <div class="report-card">
        <div class="report-number">${n.overridden}</div>
        <div class="report-label">放行次数</div>
      </div>
      <div class="report-card">
        <div class="report-number">${n.pass}</div>
        <div class="report-label">通过次数</div>
      </div>
    </div>
    ${Me(n.dimensionHits)}
    ${Ne(n.overriddenRecords)}
  `}function Me(e){if(e.length===0)return"";const t=Math.max(...e.map(n=>n.count),1);return`
    <div class="report-card full">
      <h3 class="report-section-title">维度命中分布</h3>
      <div class="dimension-distribution">
        ${e.map(n=>{const a=Math.round(n.count/t*100);return`
            <div class="dist-item">
              <div class="dist-label">${z(n.name)}</div>
              <div class="dist-bar">
                <div class="dist-fill" style="width:${a}%"></div>
              </div>
              <div class="dist-count">${n.count}</div>
            </div>
          `}).join("")}
      </div>
    </div>
  `}function Ne(e){return e.length===0?"":`
    <div class="report-card full">
      <h3 class="report-section-title">被放行的焦虑（标记为真实焦虑）</h3>
      <div class="history-list">
        ${[...e].sort((n,a)=>new Date(a.timestamp)-new Date(n.timestamp)).map(n=>`
          <div class="history-item">
            <div class="history-content">${z(n.input)}</div>
            <div class="history-meta">
              <span>${new Date(n.timestamp).toLocaleString()}</span>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `}function z(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML}let I=null;function Ce(e){e.innerHTML=`
    <div class="page">
      <div class="page-header">
        <button class="back-btn" data-action="back">← 返回</button>
        <h2 class="page-title">导入导出</h2>
      </div>

      <div class="io-section">
        <h3>导出规则</h3>
        <div class="io-checkbox-group" id="export-checkboxes"></div>
        <button class="io-btn" data-action="export-rules">导出选中规则</button>
      </div>

      <div class="io-section">
        <h3>导出历史</h3>
        <p>将全部焦虑历史记录导出为 JSON 文件，便于备份或迁移数据。</p>
        <button class="io-btn" data-action="export-history">导出全部历史</button>
      </div>

      <div class="io-section">
        <h3>导出误报报告</h3>
        <p>将误报记录导出为 JSON 文件，你可以提供给开发者以帮助改进过滤效果。</p>
        <button class="io-btn" data-action="export-misreports">导出误报报告</button>
      </div>

      <div class="io-section">
        <h3>导入规则</h3>
        <p>从 JSON 文件导入规则。如果导入的维度名称已存在，将提供选项供你选择处理方式。</p>
        <input type="file" class="io-file-input" id="import-file-input" accept=".json">
        <button class="io-btn secondary" data-action="import-rules">选择文件导入</button>
      </div>
    </div>
  `,I=new AbortController;const t=I.signal,n=b();He(e.querySelector("#export-checkboxes"),n),e.addEventListener("click",a=>{const s=a.target.dataset.action;if(s)switch(s){case"back":$("home");break;case"export-rules":qe(e);break;case"export-history":Oe();break;case"export-misreports":_e();break;case"import-rules":e.querySelector("#import-file-input").click();break}},{signal:t}),e.querySelector("#import-file-input").addEventListener("change",a=>{const s=a.target.files[0];s&&Ae(s,e)},{signal:t})}function Ee(){I&&(I.abort(),I=null)}function He(e,t){e.innerHTML=t.dimensions.map(n=>`
    <label class="io-checkbox">
      <input type="checkbox" value="${q(n.id)}" checked>
      ${q(n.name)}
    </label>
  `).join("")}function qe(e){const t=b(),n=e.querySelectorAll('#export-checkboxes input[type="checkbox"]:checked'),a=new Set(Array.from(n).map(l=>l.value)),s=t.dimensions.filter(l=>a.has(l.id));if(s.length===0)return;_({dimensions:s},"anxiety_filter_rules_export.json")}function Oe(){const e=w();e.length!==0&&_(e,"anxiety_filter_history_export.json")}function _e(){const e=re();if(e.length===0){alert("暂无误报记录");return}const t={exportedAt:new Date().toISOString(),appVersion:"1.0.0",totalMisreports:e.length,misreports:e};_(t,"anxiety_filter_misreports.json")}function Ae(e,t){const n=new FileReader;n.onload=a=>{try{const s=JSON.parse(a.target.result);if(!s.dimensions||!Array.isArray(s.dimensions)){alert("无效的规则文件：缺少 dimensions 数组");return}Re(s.dimensions)}catch(s){alert("无效的 JSON 文件："+s.message)}},n.readAsText(e),t.querySelector("#import-file-input").value=""}function Re(e){const t=b(),n=new Map(t.dimensions.map((r,d)=>[r.name,d])),a=[],s=e.filter(r=>n.has(r.name)),i=e.filter(r=>!n.has(r.name));for(const r of i)a.push(r);if(s.length===0){D(t,a);return}let l=0;function o(){if(l>=s.length){D(t,a);return}const r=s[l];Te(r,d=>{switch(d){case"keep":break;case"overwrite":{const c=n.get(r.name);t.dimensions[c]=JSON.parse(JSON.stringify(r));break}case"duplicate":{const c=JSON.parse(JSON.stringify(r));c.id=r.id+"_imported_"+Date.now(),c.name=r.name+"（导入）",a.push(c);break}}l++,o()})}o()}function D(e,t){for(const n of t)e.dimensions.push(n);y(e),alert("规则导入成功！")}function Te(e,t){const n=document.createElement("div");n.className="modal-overlay",n.innerHTML=`
    <div class="modal">
      <h3>维度冲突</h3>
      <p>维度"${q(e.name)}"已存在，请选择处理方式：</p>
      <div class="modal-actions" style="flex-wrap:wrap;justify-content:stretch;">
        <button class="modal-btn secondary" data-import-action="keep" style="flex:1;">保留现有</button>
        <button class="modal-btn primary" data-import-action="overwrite" style="flex:1;">覆盖为导入内容</button>
        <button class="modal-btn secondary" data-import-action="duplicate" style="flex:1;margin-top:0;">合并为两个维度</button>
      </div>
    </div>
  `,document.body.appendChild(n),n.querySelectorAll("[data-import-action]").forEach(a=>{a.addEventListener("click",()=>{n.remove(),t(a.dataset.importAction)})}),n.addEventListener("click",a=>{a.target===n&&n.remove()})}function _(e,t){const n=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),a=URL.createObjectURL(n),s=document.createElement("a");s.href=a,s.download=t,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(a)}function q(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML}const j=document.getElementById("app"),De={home:oe,rules:pe,history:xe,report:$e,"import-export":Ee};function je(){Object.values(De).forEach(e=>{try{e()}catch{}})}function F(e){je(),j.innerHTML="";const t=document.createElement("div");switch(t.className="page",e){case"home":T(t);break;case"rules":ue(t);break;case"history":ge(t);break;case"report":Ie(t);break;case"import-export":Ce(t);break;default:T(t)}j.appendChild(t)}const Pe=K();document.body.appendChild(Pe);P(e=>{F(e)});F("home");
