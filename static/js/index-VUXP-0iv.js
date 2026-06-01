(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function s(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(n){if(n.ep)return;n.ep=!0;const i=s(n);fetch(n.href,i)}})();let H=null;function S(e){H&&H(e)}function j(e){H=e}function F(){const e=document.createElement("div");return e.className="nav-container",e.innerHTML=`
    <button class="nav-trigger" title="菜单">+</button>
    <div class="nav-menu">
      <button class="nav-item" data-page="home">过滤焦虑</button>
      <button class="nav-item" data-page="rules">规则管理</button>
      <button class="nav-item" data-page="history">焦虑历史</button>
      <button class="nav-item" data-page="report">焦虑报告</button>
      <button class="nav-item" data-page="import-export">导入导出</button>
    </div>
  `,e.querySelectorAll(".nav-item").forEach(t=>{t.addEventListener("click",()=>{S(t.dataset.page),e.querySelector(".nav-menu").classList.remove("active")})}),j(t=>{e.querySelectorAll(".nav-item").forEach(s=>{s.classList.toggle("active",s.dataset.page===t)})}),e}const U=["担心","害怕","焦虑","不安","愁","烦","困扰","纠结","迷茫","恐慌","紧张","压力","慌","受不了","撑不住","不够","太差","不满意","没信心","不自信","怎么办","万一","会不会","能不能","后悔","早知道","怪自己","失败","被拒绝","被批评","看不起","丢脸","出丑","难过","伤心","痛苦","绝望","无助","孤独","没对象","单身","失恋","分手","离婚","吵架","冷战","矛盾","误会","出轨","背叛","不被爱","不回复","不主动","讨厌","厌恶","恨","失眠","睡不着","做噩梦","没意思","没意义","没希望","没人","没钱","没时间","不如","比不上","落后","业绩","收入","考核","指标","裁员","被裁","失业","降薪","掉粉","没人看","还贷","房贷","负债","来不及","赶不上","不多了","不对劲","不正常","不顺利","出问题","犯错","搞砸","闯祸","惹麻烦","怕","丑","累","差","糟"],K=["真好","真棒","不错","顺利","成功","开心","快乐","幸福","美好","谢谢","感谢","感恩","晚安","早安","恭喜"];function V(e){return e.includes(".*")||e.includes("^")||e.includes("$")||e.includes("+")||e.includes("?")||e.includes("[")||e.includes("(")||e.includes("|")}function G(e,t){return e.includes(t)}function Q(e,t){try{return new RegExp(t).test(e)}catch{return!1}}function A(e){return e.trim().length<2?!1:U.some(t=>e.includes(t))}function W(e){return K.some(t=>e.includes(t))}function Y(e,t){const s=e.filter(o=>o.severity>0).length,a=Math.max(1,s),n=e.reduce((o,r)=>o+(r.severity||0),0);let i=0;for(const o of e)for(const r of o.matchedPatterns){const c=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),d=(t.match(new RegExp(c,"g"))||[]).length;i+=1+Math.max(0,d-1)*.5}const l=a*.4+n*.4+i*.2;return Math.round(l*10)/10}function X(e,t){var a;const s=((a=t.intensity)==null?void 0:a.levels)||[];for(const n of s)if(e<n.threshold)return n;return s.length>0?s[s.length-1]:{id:"moderate",name:"中度",threshold:999,messagePrefix:"🧐",action:"guide"}}function Z(e,t){const s=[];for(const i of t.dimensions)for(const l of i.values){const o=[];for(const r of l.patterns)V(r)?Q(e,r)&&o.push(r):G(e,r)&&o.push(r);o.length>0&&s.push({dimensionId:i.id,dimensionName:i.name,valueId:l.id,valueName:l.name,matchedPatterns:o,severity:l.severity||1,messages:l.messages||{},message:l.message||"",intercept:l.intercept})}const a=s.some(i=>i.intercept),n=Y(s,e);return{intercepted:a,matches:s,intensity:n}}const J={version:2,intensity:{levels:[{id:"mild",name:"轻度",threshold:1,messagePrefix:"💡 小提醒：",action:"remind"},{id:"moderate",name:"中度",threshold:2.5,messagePrefix:"🤔 注意到你在：",action:"guide"},{id:"severe",name:"重度",threshold:1/0,messagePrefix:"❤️ 请停下来：",action:"intervene"}]},dimensions:[{id:"time",name:"时间",description:"焦虑涉及的时间维度",values:[{id:"past",name:"过去",severity:1,messages:{mild:"这件事已经过去了。",moderate:"这件事已经过去了，你无法回到过去改变它。",severe:"反复回想过去只会消耗你的能量，把注意力放在当下能做的事情上。"},intercept:!0,type:"keyword",patterns:["昨天","前天","上周","上个月","去年","以前","曾经","之前","上次","刚才","当时","那时","后悔","早知道","要是…就好了","当初就不该","我怎么就","真不该","悔不当初","想起来就","如果当时","要是我","我当时应该","我当时怎么会"]},{id:"future",name:"未来",severity:1,messages:{mild:"未来还没有到来。",moderate:"你担心的事情大概率不会发生。",severe:"过度担忧未来会让你失去当下的力量。回到现在，你能做的比想象中多。"},intercept:!0,type:"keyword",patterns:["担心","害怕","怕","恐怕","万一","明天","下周","下个月","明年","以后","将来","未来","到时候","可能会","也许会","说不定会","会不会","能不能","有没有可能","要是…怎么办","如果…怎么办","万一…怎么办","到时候…怎么办"]},{id:"present",name:"现在",severity:0,messages:{mild:"",moderate:"",severe:""},intercept:!1,type:"keyword",patterns:["正在","此刻","当下","目前"]}]},{id:"subject",name:"主体",description:"焦虑涉及的主体是谁",values:[{id:"others_mark",name:"涉及他人",severity:0,messages:{mild:"",moderate:"",severe:""},intercept:!1,type:"keyword",patterns:["他","她"]},{id:"others",name:"他人问题",severity:1,messages:{mild:"你无法控制别人的想法。",moderate:"别人的想法和行为不在你的控制范围内。",severe:"把注意力从别人身上放回自己能做的事情上。你只能改变自己。"},intercept:!0,type:"keyword",patterns:["他们","别人","老板","同事","朋友","家人","领导","客户","老师","同学","这个人","那个人"]},{id:"fate",name:"上天/环境",severity:1,messages:{mild:"有些事情超出我们的控制。",moderate:"接受不可控，也是一种力量。",severe:"与其担忧无法改变的大环境，不如关注自己能做的小事情。"},intercept:!0,type:"keyword",patterns:["命运","老天","天意","运气","命中注定","天灾","意外","行情","市场","大环境","经济"]},{id:"self",name:"自己",severity:0,messages:{mild:"",moderate:"",severe:""},intercept:!1,type:"keyword",patterns:["我","自己","本人"]}]},{id:"outcome",name:"结果/状态",description:"焦虑涉及的事情结果评价",values:[{id:"negative",name:"负面评价",severity:1.5,messages:{mild:"这只是一个暂时的评价。",moderate:"对结果的负面评价往往是暂时的。",severe:"即使结果不如意，也不代表你不行。这只是过程中的一步。"},intercept:!0,type:"pattern",patterns:[".*都不行",".*做得不行",".*能力不行",".*成绩不行",".*就是不行","什么都不行",".*不好",".*很少",".*太差",".*不满意","没.*做.*好","出单.*少","生意.*不行","不合适",".*薪资.*[少低]",".*工资.*[少低]",".*待遇.*差",".*薪水.*[少低]",".*阅读量.*[少低差]",".*流量.*[少低差]",".*粉丝.*[少低]",".*涨粉.*[少慢]"]}]},{id:"control",name:"控制感",description:"对失控感的焦虑",values:[{id:"loss_of_control",name:"失控感",severity:1.5,messages:{mild:"你其实有更多选择。",moderate:"失控感是焦虑的主要来源，试着找到你能控制的部分。",severe:"当感觉一切都失去控制时，先从呼吸开始，找回对当下的掌控。"},intercept:!0,type:"keyword",patterns:["必须","不得不","被迫","别无选择","没办法","只能这样","没得选","控制不了","无法控制","身不由己","由不得我"]}]},{id:"perfectionism",name:"完美主义",description:"对犯错和不完美的焦虑",values:[{id:"perfection",name:"完美倾向",severity:1,messages:{mild:"完美是一种幻想。",moderate:'追求完美会让人永远不满足。允许自己做一个"够好"的人。',severe:"完美主义不是优点，而是枷锁。完成比完美更重要。"},intercept:!0,type:"keyword",patterns:["完美","无可挑剔","完美主义","不够完美","不能出错","不能犯错","必须完美","零失误","不能有瑕疵"]}]},{id:"catastrophizing",name:"灾难化思维",description:"把事情往最坏方向想象的倾向",values:[{id:"catastrophe",name:"灾难化",severity:2,messages:{mild:"事情没有那么糟。",moderate:"你在想象最坏的情况，但事实往往没有那么糟糕。",severe:"灾难化的想法会让你陷入恐慌。停下来，看看实际发生了什么。"},intercept:!0,type:"keyword",patterns:["完蛋了","没救了","死定了","天塌了","彻底完了","全毁了","一切都完了","世界末日","无法承受","受不了了","活不下去了","撑不住了"]}]},{id:"comparison",name:"社会比较",description:"与他人比较产生的焦虑",values:[{id:"social_compare",name:"与他人比较",severity:1,messages:{mild:"每个人都有自己的节奏。",moderate:"比较是偷走快乐的贼。你看到的是别人的光鲜，看不到他们的艰难。",severe:"过度比较会让你忽视自己的独特价值。你不需要比别人好，你只需要做自己。"},intercept:!0,type:"pattern",patterns:["比.*差","不如.*","比不上","落后","比不上别人","别人都","人家都","为什么别人","别人比我","所有人都比我"]}]},{id:"responsibility",name:"责任边界",description:"过度承担责任的焦虑",values:[{id:"over_responsibility",name:"过度自责",severity:1,messages:{mild:"不需要把一切都归咎于自己。",moderate:"不是所有事情都是你的责任。学会分清什么是你的，什么是别人的。",severe:"过度承担责任会让你不堪重负。有些事情真的不是你的错。"},intercept:!0,type:"keyword",patterns:["都怪我","都是我的错","是我的责任","全赖我","是我不好","都是因为我","对不起大家","怪我不好","是我害了"]}]},{id:"self_worth",name:"自我价值",description:"对自身价值的焦虑",values:[{id:"worthlessness",name:"自我否定",severity:2,messages:{mild:"你值得被善待。",moderate:'你不需要"有用"才有价值。你的存在本身就是价值。',severe:"对自己的负面评价往往是扭曲的。你远比想象中更好。"},intercept:!0,type:"pattern",patterns:["我就是个废物","我没用","我什么都做不好","我真差劲","我一无是处","我毫无价值","我不配","我不值得","我是个失败者","找不到人生意义","不知道人生有什么意义","找不到意义","人生没有目标","找不到目标"]}]},{id:"certainty",name:"确定性需求",description:"过度寻求确定性的焦虑",values:[{id:"need_certainty",name:"寻求确定",severity:1,messages:{mild:"不确定性是生活的一部分。",moderate:"没有人能给你100%的保证。学会与不确定性共处。",severe:"过度寻求确定性会让你陷入焦虑的循环。信任自己有应对未知的能力。"},intercept:!0,type:"pattern",patterns:["能不能保证","能保证.*吗","确定.*吗","肯定.*吗","有没有可能","到底会不会","确定一定以及肯定"]}]},{id:"bw_thinking",name:"非黑即白",description:"极端化的二元思维",values:[{id:"black_white",name:"极端化",severity:1,messages:{mild:"事情很少是非黑即白的。",moderate:"非黑即白的思维方式会让你看不到中间的可能性。",severe:'世界上很少有绝对的"彻底完了"。你只是遇到了一个困难。'},intercept:!0,type:"pattern",patterns:["彻底完了","彻底失败","根本不是","完全不","一点都不","一点也","完全不行","彻底没希望"]}]},{id:"overgeneralization",name:"以偏概全",description:"把个别事件推广到整体的倾向",values:[{id:"overgeneral",name:"过度推广",severity:1,messages:{mild:"一次不等于永远。",moderate:"不要用一次的经历定义所有的事情。",severe:'"总是"和"从来"往往不是事实。这只是你当下的感受，不是永恒的真相。'},intercept:!0,type:"keyword",patterns:["总是这样","每次都这样","从来都","没有一次","永远都","个个都","次次都","回回都"]}]}]},C={rules:"anxiety_filter_rules",history:"anxiety_filter_history"};function f(){try{const e=localStorage.getItem(C.rules);if(e){const t=JSON.parse(e);if(t.intensity)return t}}catch(e){console.warn("Failed to load rules from localStorage:",e)}return JSON.parse(JSON.stringify(J))}function p(e){try{localStorage.setItem(C.rules,JSON.stringify(e))}catch(t){console.warn("Failed to save rules:",t)}}function I(){try{const e=localStorage.getItem(C.history);if(e)return JSON.parse(e)}catch(e){console.warn("Failed to load history:",e)}return[]}function q(e){try{localStorage.setItem(C.history,JSON.stringify(e))}catch(t){console.warn("Failed to save history:",t)}}function ee(e){const t=I();return t.unshift(e),q(t),t}function te(e,t){const s=I(),a=s.findIndex(n=>n.id===e);return a!==-1&&(s[a]={...s[a],...t},q(s)),s}function se(){q([])}function ne(){p(JSON.parse(JSON.stringify(J)))}function P(e){try{const t=JSON.parse(localStorage.getItem("anxiety_filter_misreports")||"[]");t.push({id:crypto.randomUUID(),originalInput:e,timestamp:new Date().toISOString()}),localStorage.setItem("anxiety_filter_misreports",JSON.stringify(t))}catch(t){console.warn("Failed to save misreport:",t)}}function ae(){try{const e=localStorage.getItem("anxiety_filter_misreports");if(e)return JSON.parse(e)}catch(e){console.warn("Failed to load misreports:",e)}return[]}let b=null,L=null;function R(e){e.innerHTML=`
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
  `,b=new AbortController;const t=b.signal,s=e.querySelector(".home-input"),a=e.querySelector(".filter-btn"),n=e.querySelector(".result-area"),i=e.querySelector(".title-wrapper"),l=e.querySelector(".title-tooltip");let o=null,r=0;const c=l.dataset.fulltext||"";i.addEventListener("mouseenter",()=>{o||l.textContent.length>0||(r=0,o=setInterval(()=>{r<c.length?(l.textContent=c.slice(0,r+1),r++):(clearInterval(o),o=null)},40))},{signal:t}),i.addEventListener("mouseleave",()=>{o&&(clearInterval(o),o=null),r=0,l.textContent=""},{signal:t});function d(){const u=s.value.trim();if(!u)return;const v=f(),$=Z(u,v),_={id:crypto.randomUUID(),input:u,timestamp:new Date().toISOString(),result:{intercepted:$.intercepted,matches:$.matches,intensity:$.intensity,overridden:!1}};ee(_),L=_.id,n.style.display="block",ce(n,$,u)}a.addEventListener("click",d,{signal:t}),s.addEventListener("keydown",u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d())},{signal:t})}function ie(){b&&(b.abort(),b=null),L=null}function re(e,t){return(e.messages||{})[t]||e.message||""}function oe(e,t,s){const a=t.matches.filter(c=>c.intercept),n=t.intensity,i=f(),l=X(n,i);e.innerHTML=`
    <div class="result-card intercepted">
      <div class="result-icon">${l.messagePrefix}</div>
      <div class="result-title intercepted intensity-${l.id}">
        ${l.name}焦虑 · 强度 ${n}
      </div>
      <div class="result-sub">以下是一些相关的提醒：</div>
      <div class="match-list">
        ${a.map(c=>`
          <div class="match-item">
            <div class="match-header">${c.dimensionName} · ${c.valueName}</div>
            <div class="match-value">匹配: ${c.matchedPatterns.join(", ")}</div>
            <div class="match-message">${re(c,l.id)}</div>
          </div>
        `).join("")}
      </div>
      <div class="result-actions">
        <button class="override-btn">放行 · 这是真实焦虑</button>
        <button class="misreport-btn">反馈误报</button>
      </div>
    </div>
  `,e.querySelector(".override-btn").addEventListener("click",()=>{L&&te(L,{result:{intercepted:t.intercepted,matches:t.matches,intensity:t.intensity,overridden:!0}}),e.innerHTML=`
      <div class="result-card pass">
        <div class="result-icon">💚</div>
        <div class="result-title pass">这看起来是一个值得关注的焦虑</div>
        <div class="result-sub">即使在过滤中检测到了一些相关维度，这个焦虑对你来说是有意义的。</div>
      </div>
    `}),e.querySelector(".misreport-btn").addEventListener("click",()=>{P(s),e.innerHTML=`
      <div class="result-card pass">
        <div class="result-icon">🙏</div>
        <div class="result-title pass">感谢你的反馈</div>
        <div class="result-sub">已记录误报信息，可以反馈给开发者哦。</div>
      </div>
    `})}function le(e,t){for(const s of e)if(s.intercept)for(const a of s.matchedPatterns){if(/[.*+?^${}()|[\]\\]/.test(a))return!1;const n=t.indexOf(a);if(n<=0)return!1;const i=t[n-1];if(i!=="不"&&i!=="没"&&i!=="别")return!1}return e.some(s=>s.intercept)}function y(e,t){const s=document.createElement("div");s.className="result-actions",s.style.cssText="margin-top:12px;display:flex;gap:8px;justify-content:center;";const a=document.createElement("button");a.className="misreport-btn",a.textContent="反馈误报",a.addEventListener("click",()=>{P(t),e.innerHTML=`
      <div class="result-card pass">
        <div class="result-icon" style="margin-bottom:8px;">🙏</div>
        <div class="result-title pass">感谢你的反馈</div>
        <div class="result-sub">已记录误报信息，可以反馈给开发者哦。</div>
      </div>
    `}),s.appendChild(a),e.querySelector(".result-card").appendChild(s)}function ce(e,t,s){if(t.intercepted){if(s.length<4&&!A(s)){e.innerHTML=`
        <div class="result-card" style="background:var(--bg-card);border:1px solid var(--border);">
          <div class="result-icon" style="margin-bottom:8px;">🤔</div>
          <div class="result-title" style="font-size:1.1rem;font-weight:500;margin-bottom:4px;color:var(--text-secondary);">这看起来不像是一个明确的焦虑</div>
          <div class="result-sub" style="color:var(--text-muted);font-size:0.9rem;">试着描述一下具体在担心什么，焦虑通常伴随着对未来的担忧或对过去的纠结。</div>
        </div>
      `,y(e,s);return}if(le(t.matches,s)){e.innerHTML=`
        <div class="result-card" style="background:var(--bg-card);border:1px solid var(--border);">
          <div class="result-icon" style="margin-bottom:8px;">🤔</div>
          <div class="result-title" style="font-size:1.1rem;font-weight:500;margin-bottom:4px;color:var(--text-secondary);">这看起来不像是一个明确的焦虑</div>
          <div class="result-sub" style="color:var(--text-muted);font-size:0.9rem;">试着描述一下具体在担心什么，焦虑通常伴随着对未来的担忧或对过去的纠结。</div>
        </div>
      `,y(e,s);return}oe(e,t,s);return}if(A(s)){e.innerHTML=`
      <div class="result-card pass">
        <div class="result-icon">💚</div>
        <div class="result-title pass">这看起来是一个值得关注的焦虑</div>
        <div class="result-sub">这个焦虑可能值得你认真对待，关注它、理解它。</div>
      </div>
    `,y(e,s);return}if(W(s)||s.trim().length<3){e.innerHTML=`
      <div class="result-card" style="background:var(--bg-card);border:1px solid var(--border);">
        <div class="result-icon" style="margin-bottom:8px;">🤔</div>
        <div class="result-title" style="font-size:1.1rem;font-weight:500;margin-bottom:4px;color:var(--text-secondary);">这看起来不像是一个明确的焦虑</div>
        <div class="result-sub" style="color:var(--text-muted);font-size:0.9rem;">试着描述一下具体在担心什么，焦虑通常伴随着对未来的担忧或对过去的纠结。</div>
      </div>
    `,y(e,s);return}e.innerHTML=`
    <div class="result-card" style="background:var(--bg-card);border:1px solid var(--border);">
      <div class="result-icon" style="margin-bottom:8px;">🤷</div>
      <div class="result-title" style="font-size:1.1rem;font-weight:500;margin-bottom:4px;color:var(--text-secondary);">对这个内容不好判断</div>
      <div class="result-sub" style="color:var(--text-muted);font-size:0.9rem;">这个内容没有被识别为明确的焦虑，但也不一定是无意义的。你可以再具体描述一下你的感受或担忧。</div>
    </div>
  `,y(e,s)}let h=null;function de(e){e.innerHTML=`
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
  `,h=new AbortController;const t=h.signal,s=e.querySelector("#rules-content");let a=f();function n(){a=f(),me(s,a)}e.addEventListener("click",i=>{const l=i.target.dataset.action;if(l)switch(l){case"back":S("home");break;case"reset":E("重置规则","确定要将所有规则重置为默认值吗？此操作不可撤销。",()=>{ne(),n()});break;case"toggle-dim":{if(i.target.closest(".icon-btn"))return;const o=i.target.closest(".dimension-card");if(!o)return;const r=o.querySelector(".dimension-body");r.style.display=r.style.display==="none"?"block":"none";break}case"edit-dim":{const o=i.target.closest(".dimension-card");if(!o)return;const r=parseInt(o.dataset.dimIndex);pe(a,r,()=>{p(a),n()});break}case"delete-dim":{const o=i.target.closest(".dimension-card");if(!o)return;const r=parseInt(o.dataset.dimIndex);E("删除维度",`确定要删除维度"${a.dimensions[r].name}"吗？`,()=>{a.dimensions.splice(r,1),p(a),n()});break}case"edit-val":{const o=i.target.closest(".dimension-card"),r=i.target.closest(".value-card");if(!o||!r)return;const c=parseInt(o.dataset.dimIndex),d=parseInt(r.dataset.valIndex);ye(a,c,d,()=>{p(a),n()});break}case"delete-val":{const o=i.target.closest(".dimension-card"),r=i.target.closest(".value-card");if(!o||!r)return;const c=parseInt(o.dataset.dimIndex),d=parseInt(r.dataset.valIndex),u=a.dimensions[c].values[d].name;E("删除值",`确定要删除值"${u}"吗？`,()=>{a.dimensions[c].values.splice(d,1),p(a),n()});break}case"add-pattern":{const o=i.target.closest(".dimension-card"),r=i.target.closest(".value-card");if(!o||!r)return;const c=parseInt(o.dataset.dimIndex),d=parseInt(r.dataset.valIndex),u=prompt("输入新模式（支持正则表达式）：");u&&u.trim()&&(a.dimensions[c].values[d].patterns.push(u.trim()),p(a),n());break}case"remove-pattern":{const o=i.target.closest(".dimension-card"),r=i.target.closest(".value-card");if(!o||!r)return;const c=parseInt(o.dataset.dimIndex),d=parseInt(r.dataset.valIndex),u=parseInt(i.target.dataset.patternIndex);a.dimensions[c].values[d].patterns.splice(u,1),p(a),n();break}case"add-value":{const o=i.target.closest(".dimension-card");if(!o)return;const r=parseInt(o.dataset.dimIndex);fe(a,r,()=>{p(a),n()});break}case"add-dim":ve(a,()=>{p(a),n()});break}},{signal:t}),n()}function ue(){h&&(h.abort(),h=null)}function me(e,t){e.innerHTML=t.dimensions.map((s,a)=>`
    <div class="dimension-card" data-dim-index="${a}">
      <div class="dimension-header" data-action="toggle-dim">
        <div>
          <div class="dimension-name">${m(s.name)}</div>
          <div class="dimension-desc">${m(s.description||"")}</div>
        </div>
        <div class="dimension-actions">
          <button class="icon-btn" data-action="edit-dim" title="编辑维度">✏</button>
          <button class="icon-btn danger" data-action="delete-dim" title="删除维度">✕</button>
        </div>
      </div>
      <div class="dimension-body" style="display:none;">
        ${s.values.map((n,i)=>`
          <div class="value-card" data-val-index="${i}">
            <div class="value-header">
              <div>
                <span class="value-name">${m(n.name)}</span>
                <span class="value-type-badge">${n.type==="keyword"?"关键词":"模式"}</span>
                ${n.intercept?'<span class="intercept-badge">拦截</span>':'<span class="intercept-badge" style="background:var(--pass-light);color:var(--pass);">放行</span>'}
              </div>
              <div class="dimension-actions">
                <button class="icon-btn" data-action="edit-val" title="编辑值">✏</button>
                <button class="icon-btn danger" data-action="delete-val" title="删除值">✕</button>
              </div>
            </div>
            ${n.message?`<div class="value-message">${m(n.message)}</div>`:""}
            <div class="patterns-list">
              ${n.patterns.map((l,o)=>`
                <span class="pattern-tag">
                  ${m(l)}
                  <span class="remove" data-action="remove-pattern" data-pattern-index="${o}">×</span>
                </span>
              `).join("")}
            </div>
            <button class="add-btn" data-action="add-pattern">+ 添加模式</button>
          </div>
        `).join("")}
        <button class="add-btn" data-action="add-value">+ 添加值</button>
      </div>
    </div>
  `).join("")+`
    <button class="dimension-add-btn" data-action="add-dim">+ 添加维度</button>
  `}function m(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML}function w(e){const t=document.createElement("div");t.className="modal-overlay",t.innerHTML=`<div class="modal">${e}</div>`,document.body.appendChild(t);const s=()=>t.remove();return t.addEventListener("click",n=>{n.target===t&&s()}),t.querySelector(".modal").querySelectorAll('[data-action="cancel"]').forEach(n=>{n.addEventListener("click",s)}),{overlay:t,close:s}}function E(e,t,s){const{overlay:a,close:n}=w(`
    <h3>${m(e)}</h3>
    <p>${m(t)}</p>
    <div class="modal-actions">
      <button class="modal-btn secondary" data-action="cancel">取消</button>
      <button class="modal-btn primary">确认</button>
    </div>
  `);a.querySelector(".modal-btn.primary").addEventListener("click",()=>{n(),s()})}function pe(e,t,s){const a=e.dimensions[t],{overlay:n,close:i}=w(`
    <h3>编辑维度</h3>
    <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px;">
      <input class="form-input" id="modal-dim-name" value="${m(a.name)}" placeholder="维度名称">
      <input class="form-input" id="modal-dim-desc" value="${m(a.description||"")}" placeholder="维度描述（可选）">
    </div>
    <div class="modal-actions">
      <button class="modal-btn secondary" data-action="cancel">取消</button>
      <button class="modal-btn primary">保存</button>
    </div>
  `);n.querySelector(".modal-btn.primary").addEventListener("click",()=>{const l=n.querySelector("#modal-dim-name"),o=n.querySelector("#modal-dim-desc"),r=l.value.trim();if(!r){l.focus();return}a.name=r,a.description=o.value.trim(),i(),s()})}function ve(e,t){const{overlay:s,close:a}=w(`
    <h3>添加维度</h3>
    <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px;">
      <input class="form-input" id="modal-dim-name" placeholder="维度名称">
      <input class="form-input" id="modal-dim-desc" placeholder="维度描述（可选）">
    </div>
    <div class="modal-actions">
      <button class="modal-btn secondary" data-action="cancel">取消</button>
      <button class="modal-btn primary">添加</button>
    </div>
  `);s.querySelector(".modal-btn.primary").addEventListener("click",()=>{const n=s.querySelector("#modal-dim-name"),i=s.querySelector("#modal-dim-desc"),l=n.value.trim();if(!l){n.focus();return}e.dimensions.push({id:"dim_"+Date.now(),name:l,description:i.value.trim(),values:[]}),a(),t()})}function fe(e,t,s){const{overlay:a,close:n}=w(`
    <h3>添加值</h3>
    <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px;">
      <input class="form-input" id="modal-val-name" placeholder="值名称">
      <select class="form-select" id="modal-val-type">
        <option value="keyword">关键词</option>
        <option value="pattern">模式</option>
      </select>
      <label style="display:flex;align-items:center;gap:8px;font-size:0.9rem;color:var(--text-secondary);cursor:pointer;">
        <input type="checkbox" id="modal-val-intercept" checked> 拦截
      </label>
      <textarea class="form-textarea" id="modal-val-message" placeholder="提示消息"></textarea>
      <input class="form-input" id="modal-val-patterns" placeholder="模式（逗号分隔）">
      <small style="color:var(--text-muted);font-size:0.78rem;">多个模式用逗号分隔</small>
    </div>
    <div class="modal-actions">
      <button class="modal-btn secondary" data-action="cancel">取消</button>
      <button class="modal-btn primary">添加</button>
    </div>
  `);a.querySelector(".modal-btn.primary").addEventListener("click",()=>{const i=a.querySelector("#modal-val-name"),l=i.value.trim();if(!l){i.focus();return}const o=a.querySelector("#modal-val-type").value,r=a.querySelector("#modal-val-intercept").checked,c=a.querySelector("#modal-val-message").value.trim(),d=a.querySelector("#modal-val-patterns").value.trim(),u=d?d.split(",").map(v=>v.trim()).filter(Boolean):[];e.dimensions[t].values.push({id:"val_"+Date.now(),name:l,type:o,patterns:u,message:c,intercept:r}),n(),s()})}function ye(e,t,s,a){const n=e.dimensions[t].values[s],{overlay:i,close:l}=w(`
    <h3>编辑值</h3>
    <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px;">
      <input class="form-input" id="modal-val-name" value="${m(n.name)}" placeholder="值名称">
      <select class="form-select" id="modal-val-type">
        <option value="keyword" ${n.type==="keyword"?"selected":""}>关键词</option>
        <option value="pattern" ${n.type==="pattern"?"selected":""}>模式</option>
      </select>
      <label style="display:flex;align-items:center;gap:8px;font-size:0.9rem;color:var(--text-secondary);cursor:pointer;">
        <input type="checkbox" id="modal-val-intercept" ${n.intercept?"checked":""}> 拦截
      </label>
      <textarea class="form-textarea" id="modal-val-message" placeholder="提示消息">${m(n.message||"")}</textarea>
      <input class="form-input" id="modal-val-patterns" value="${m(n.patterns.join(", "))}" placeholder="模式（逗号分隔）">
      <small style="color:var(--text-muted);font-size:0.78rem;">多个模式用逗号分隔</small>
    </div>
    <div class="modal-actions">
      <button class="modal-btn secondary" data-action="cancel">取消</button>
      <button class="modal-btn primary">保存</button>
    </div>
  `);i.querySelector(".modal-btn.primary").addEventListener("click",()=>{const o=i.querySelector("#modal-val-name"),r=o.value.trim();if(!r){o.focus();return}n.name=r,n.type=i.querySelector("#modal-val-type").value,n.intercept=i.querySelector("#modal-val-intercept").checked,n.message=i.querySelector("#modal-val-message").value.trim();const c=i.querySelector("#modal-val-patterns").value.trim();n.patterns=c?c.split(",").map(d=>d.trim()).filter(Boolean):[],l(),a()})}let g=null;function be(e){e.innerHTML=`
    <div class="page">
      <div class="page-header">
        <button class="back-btn" data-action="back">← 返回</button>
        <h2 class="page-title">焦虑历史</h2>
      </div>
      <div id="history-content"></div>
    </div>
  `,g=new AbortController;const t=g.signal,s=e.querySelector("#history-content");function a(){const n=I();ge(s,n)}e.addEventListener("click",n=>{const i=n.target.dataset.action;if(i)switch(i){case"back":S("home");break;case"clear-history":se(),a();break}},{signal:t}),a()}function he(){g&&(g.abort(),g=null)}function ge(e,t){if(t.length===0){e.innerHTML=`
      <div class="empty-state">
        <div class="icon">📝</div>
        <p>还没有记录过焦虑</p>
      </div>
    `;return}const s=[...t].sort((a,n)=>new Date(n.timestamp)-new Date(a.timestamp));e.innerHTML=`
    <button class="danger-btn" data-action="clear-history" style="margin-bottom:16px;">清空所有历史</button>
    <div class="history-list">
      ${s.map(a=>xe(a)).join("")}
    </div>
  `}function xe(e){const{input:t,timestamp:s,result:a}=e,n=a&&a.intercepted,i=a&&a.overridden;let l,o;n?i?(l="overridden",o="已放行"):(l="intercepted",o="被拦截"):(l="pass",o="通过");const r=a&&a.matches&&n&&!i?`<div class="history-matches">
        ${a.matches.filter(c=>c.intercept).map(c=>`
          <span class="history-match-tag">${M(c.dimensionName)} · ${M(c.valueName)}</span>
        `).join("")}
      </div>`:"";return`
    <div class="history-item">
      <div class="history-content">${M(t)}</div>
      <div class="history-meta">
        <span>${new Date(s).toLocaleString()}</span>
        <span class="history-status ${l}">${o}</span>
      </div>
      ${r}
    </div>
  `}function M(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML}let x=null;function ke(e){e.innerHTML=`
    <div class="page">
      <div class="page-header">
        <button class="back-btn" data-action="back">← 返回</button>
        <h2 class="page-title">焦虑报告</h2>
      </div>
      <div id="report-content"></div>
    </div>
  `,x=new AbortController;const t=x.signal,s=e.querySelector("#report-content");function a(){const n=I();we(s,n)}e.addEventListener("click",n=>{const i=n.target.dataset.action;if(i)switch(i){case"back":S("home");break}},{signal:t}),a()}function Se(){x&&(x.abort(),x=null)}function Ie(e){const t=e.length;let s=0,a=0,n=0;const i={},l=[];for(const r of e){const c=r.result||{};if(c.intercepted){if(a++,c.overridden&&(n++,l.push(r)),c.matches){const d=new Set;for(const u of c.matches){const v=u.dimensionId||u.dimensionName;d.has(v)||(d.add(v),i[v]||(i[v]={name:u.dimensionName,count:0}),i[v].count++)}}}else s++}const o=t>0?Math.round(a/t*100):0;return{total:t,pass:s,intercepted:a,overridden:n,interceptedPercent:o,dimensionHits:Object.values(i),overriddenRecords:l,totalIntercepted:a}}function we(e,t){if(t.length===0){e.innerHTML=`
      <div class="empty-state">
        <div class="icon">📊</div>
        <p>还没有足够的记录来生成报告</p>
      </div>
    `;return}const s=Ie(t);e.innerHTML=`
    <div class="report-grid">
      <div class="report-card">
        <div class="report-number">${s.total}</div>
        <div class="report-label">总记录数</div>
      </div>
      <div class="report-card">
        <div class="report-number">${s.intercepted}</div>
        <div class="report-label">拦截次数 (${s.interceptedPercent}%)</div>
      </div>
      <div class="report-card">
        <div class="report-number">${s.overridden}</div>
        <div class="report-label">放行次数</div>
      </div>
      <div class="report-card">
        <div class="report-number">${s.pass}</div>
        <div class="report-label">通过次数</div>
      </div>
    </div>
    ${$e(s.dimensionHits)}
    ${Le(s.overriddenRecords)}
  `}function $e(e){if(e.length===0)return"";const t=Math.max(...e.map(s=>s.count),1);return`
    <div class="report-card full">
      <h3 class="report-section-title">维度命中分布</h3>
      <div class="dimension-distribution">
        ${e.map(s=>{const a=Math.round(s.count/t*100);return`
            <div class="dist-item">
              <div class="dist-label">${z(s.name)}</div>
              <div class="dist-bar">
                <div class="dist-fill" style="width:${a}%"></div>
              </div>
              <div class="dist-count">${s.count}</div>
            </div>
          `}).join("")}
      </div>
    </div>
  `}function Le(e){return e.length===0?"":`
    <div class="report-card full">
      <h3 class="report-section-title">被放行的焦虑（标记为真实焦虑）</h3>
      <div class="history-list">
        ${[...e].sort((s,a)=>new Date(a.timestamp)-new Date(s.timestamp)).map(s=>`
          <div class="history-item">
            <div class="history-content">${z(s.input)}</div>
            <div class="history-meta">
              <span>${new Date(s.timestamp).toLocaleString()}</span>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `}function z(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML}let k=null;function Ce(e){e.innerHTML=`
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
  `,k=new AbortController;const t=k.signal,s=f();Me(e.querySelector("#export-checkboxes"),s),e.addEventListener("click",a=>{const n=a.target.dataset.action;if(n)switch(n){case"back":S("home");break;case"export-rules":He(e);break;case"export-history":Ne();break;case"export-misreports":qe();break;case"import-rules":e.querySelector("#import-file-input").click();break}},{signal:t}),e.querySelector("#import-file-input").addEventListener("change",a=>{const n=a.target.files[0];n&&Oe(n,e)},{signal:t})}function Ee(){k&&(k.abort(),k=null)}function Me(e,t){e.innerHTML=t.dimensions.map(s=>`
    <label class="io-checkbox">
      <input type="checkbox" value="${N(s.id)}" checked>
      ${N(s.name)}
    </label>
  `).join("")}function He(e){const t=f(),s=e.querySelectorAll('#export-checkboxes input[type="checkbox"]:checked'),a=new Set(Array.from(s).map(l=>l.value)),n=t.dimensions.filter(l=>a.has(l.id));if(n.length===0)return;O({dimensions:n},"anxiety_filter_rules_export.json")}function Ne(){const e=I();e.length!==0&&O(e,"anxiety_filter_history_export.json")}function qe(){const e=ae();if(e.length===0){alert("暂无误报记录");return}const t={exportedAt:new Date().toISOString(),appVersion:"1.0.0",totalMisreports:e.length,misreports:e};O(t,"anxiety_filter_misreports.json")}function Oe(e,t){const s=new FileReader;s.onload=a=>{try{const n=JSON.parse(a.target.result);if(!n.dimensions||!Array.isArray(n.dimensions)){alert("无效的规则文件：缺少 dimensions 数组");return}_e(n.dimensions)}catch(n){alert("无效的 JSON 文件："+n.message)}},s.readAsText(e),t.querySelector("#import-file-input").value=""}function _e(e){const t=f(),s=new Map(t.dimensions.map((r,c)=>[r.name,c])),a=[],n=e.filter(r=>s.has(r.name)),i=e.filter(r=>!s.has(r.name));for(const r of i)a.push(r);if(n.length===0){T(t,a);return}let l=0;function o(){if(l>=n.length){T(t,a);return}const r=n[l];Ae(r,c=>{switch(c){case"keep":break;case"overwrite":{const d=s.get(r.name);t.dimensions[d]=JSON.parse(JSON.stringify(r));break}case"duplicate":{const d=JSON.parse(JSON.stringify(r));d.id=r.id+"_imported_"+Date.now(),d.name=r.name+"（导入）",a.push(d);break}}l++,o()})}o()}function T(e,t){for(const s of t)e.dimensions.push(s);p(e),alert("规则导入成功！")}function Ae(e,t){const s=document.createElement("div");s.className="modal-overlay",s.innerHTML=`
    <div class="modal">
      <h3>维度冲突</h3>
      <p>维度"${N(e.name)}"已存在，请选择处理方式：</p>
      <div class="modal-actions" style="flex-wrap:wrap;justify-content:stretch;">
        <button class="modal-btn secondary" data-import-action="keep" style="flex:1;">保留现有</button>
        <button class="modal-btn primary" data-import-action="overwrite" style="flex:1;">覆盖为导入内容</button>
        <button class="modal-btn secondary" data-import-action="duplicate" style="flex:1;margin-top:0;">合并为两个维度</button>
      </div>
    </div>
  `,document.body.appendChild(s),s.querySelectorAll("[data-import-action]").forEach(a=>{a.addEventListener("click",()=>{s.remove(),t(a.dataset.importAction)})}),s.addEventListener("click",a=>{a.target===s&&s.remove()})}function O(e,t){const s=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),a=URL.createObjectURL(s),n=document.createElement("a");n.href=a,n.download=t,document.body.appendChild(n),n.click(),document.body.removeChild(n),URL.revokeObjectURL(a)}function N(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML}const D=document.getElementById("app"),Re={home:ie,rules:ue,history:he,report:Se,"import-export":Ee};function Te(){Object.values(Re).forEach(e=>{try{e()}catch{}})}function B(e){Te(),D.innerHTML="";const t=document.createElement("div");switch(t.className="page",e){case"home":R(t);break;case"rules":de(t);break;case"history":be(t);break;case"report":ke(t);break;case"import-export":Ce(t);break;default:R(t)}D.appendChild(t)}const De=F();document.body.appendChild(De);j(e=>{B(e)});B("home");
