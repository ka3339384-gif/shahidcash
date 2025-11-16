const app = {
  userKey: 'shthed_user_v1',
  defaultVideos: [
    {id:1,title:'›ÌœÌÊ  Ã—Ì»Ì 1',url:'https://www.youtube.com/watch?v=dQw4w9WgXcQ'},
    {id:2,title:'›ÌœÌÊ  Ã—Ì»Ì 2',url:'https://www.youtube.com/watch?v=3JZ_D3ELwOQ'}
  ]
}

const qs = (s,p=document)=>p.querySelector(s)
const qsa = (s,p=document)=>Array.from(p.querySelectorAll(s))

document.addEventListener('DOMContentLoaded',()=>{
  const stored = localStorage.getItem(app.userKey)
  if(stored) showDashboard(JSON.parse(stored))
  bindAuth()
  bindNav()
  renderVideos(app.defaultVideos)
})

function bindAuth(){
  qs('#registerForm').addEventListener('submit',e=>{
    e.preventDefault()
    const name=qs('#r_name').value.trim();
    const phone=qs('#r_phone').value.trim();
    const email=qs('#r_email').value.trim();
    const pass=qs('#r_pass').value;
    if(!name||!phone||!email||!pass){alert('«ﬂ„· »Ì«‰«  «· ”ÃÌ·');return}
    const user={name,phone,email,pass,points:0,referrals:0,refPoints:0,avatarData:null,id:'U'+Date.now()}
    localStorage.setItem(app.userKey,JSON.stringify(user))
    showDashboard(user)
  })

  qs('#loginForm').addEventListener('submit',e=>{
    e.preventDefault()
    const email=qs('#email').value.trim();
    const pass=qs('#password').value;
    const stored=localStorage.getItem(app.userKey)
    if(!stored){alert('·« ÌÊÃœ Õ”«»° √‰‘∆ Õ”«» ÃœÌœ');return}
    const user=JSON.parse(stored)
    if(user.email===email && user.pass===pass){
      showDashboard(user)
    } else alert('»Ì«‰«  €Ì— ’ÕÌÕ…')
  })
}

function showDashboard(user){
  localStorage.setItem(app.userKey,JSON.stringify(user))
  qs('#loginScreen').style.display='none'
  qs('#dashboardWrap').style.display='block'

  qs('#miniAvatar').textContent = (user.name||'„” Œœ„')[0] || '’'
  qs('#miniName').textContent = user.name || '«”„'
  qs('#miniEmail').textContent = user.email || ''

  qs('#homeAvatar').textContent = (user.name||'„” Œœ„')[0]
  qs('#homeName').textContent = user.name
  qs('#homeEmail').textContent = user.email

  qs('#pointsBig').textContent = user.points
  qs('#walletPoints').textContent = user.points
  qs('#pName').textContent = user.name
  qs('#pEmail').textContent = user.email
  qs('#pPhone').textContent = user.phone
  qs('#pPoints').textContent = user.points

  qs('#refLink').textContent = location.origin + '/ref/' + user.id
  qs('#refCount').textContent = user.referrals || 0
  qs('#refPoints').textContent = user.refPoints || 0

  bindDashboardEvents()
}

function bindNav(){
  qsa('.nav button').forEach(btn=>btn.addEventListener('click',e=>{
    qsa('.nav button').forEach(b=>b.classList.remove('active'))
    e.currentTarget.classList.add('active')
    const tab=e.currentTarget.dataset.tab
    qsa('.tabcontent').forEach(s=>s.style.display='none')
    qs('#'+tab).style.display='block'
  }))

  qs('#logoutBtn').addEventListener('click',()=>{
    qs('#dashboardWrap').style.display='none'
    qs('#loginScreen').style.display='block'
  })
}

function bindDashboardEvents(){
  qs('#copyRef').addEventListener('click',()=>{
    navigator.clipboard.writeText(qs('#refLink').textContent).then(()=>alert(' „ ‰”Œ —«»ÿ «·≈Õ«·…'))
  })

  qs('#withdrawForm').addEventListener('submit',e=>{
    e.preventDefault()
    const stored=JSON.parse(localStorage.getItem(app.userKey))
    const name=qs('#withdrawName').value.trim();
    const number=qs('#withdrawNumber').value.trim();
    const points=parseInt(qs('#withdrawPoints').value)
    const method=qs('#withdrawMethodSelect').value
    if(points<500){alert('«·Õœ «·√œ‰Ï ··”Õ» 500 ‰ﬁÿ…');return}
    if(points>stored.points){alert('·Ì” ·œÌﬂ ‰ﬁ«ÿ ﬂ«›Ì…');return}
    stored.points -= points
    const log = `ÿ·» ”Õ»: ${points} ‰ﬁÿ… - ${method} - ${name} - ${number}`
    localStorage.setItem(app.userKey,JSON.stringify(stored))
    qs('#withdrawLog').textContent = log
    updateUIFromStorage()
    alert(' „ ≈—”«· ÿ·» «·”Õ» ( Ã—Ì»Ì)')
  })

  qs('#cancelWithdraw').addEventListener('click',()=>qs('#withdrawForm').reset())

  qs('#profilePic').addEventListener('change',e=>{
    const f=e.target.files[0]
    if(!f) return
    const reader=new FileReader()
    reader.onload = ev=>{
      const data = ev.target.result
      const stored = JSON.parse(localStorage.getItem(app.userKey))
      stored.avatarData = data
      localStorage.setItem(app.userKey,JSON.stringify(stored))
      qs('#profileAvatar').style.backgroundImage = `url(${data})`
      qs('#profileAvatar').textContent = ''
      qs('#miniAvatar').style.backgroundImage = `url(${data})`
    }
    reader.readAsDataURL(f)
  })
}

function renderVideos(videos){
  const list = qs('#videosList')
  list.innerHTML = ''
  videos.forEach(v=>{
    const el = document.createElement('div')
    el.className = 'video-item'
    el.innerHTML = `<div style=\"flex:1\"><strong>${v.title}</strong><div class=\"sub\">${v.url}</div></div>
      <div style=\"display:flex;gap:8px\">
        <a href=\"${v.url}\" target=\"_blank\" class=\"small\">«› Õ</a>
        <button data-id=\"${v.id}\" class=\"primary watchBtn\">”Ã· „‘«Âœ… 3 œﬁ«∆ﬁ (+50)</button>
      </div>`
    list.appendChild(el)
  })
  qsa('.watchBtn').forEach(btn=>btn.addEventListener('click',()=>{
    const stored=JSON.parse(localStorage.getItem(app.userKey))
    stored.points = (stored.points||0) + 50
    localStorage.setItem(app.userKey,JSON.stringify(stored))
    updateUIFromStorage()
    alert(' „ ≈÷«›… 50 ‰ﬁÿ… ·„‘«Âœ ﬂ 3 œﬁ«∆ﬁ ( Ã—Ì»Ì)')
  }))
}

function updateUIFromStorage(){
  const stored = JSON.parse(localStorage.getItem(app.userKey))
  if(!stored) return
  qs('#pointsBig').textContent = stored.points
  qs('#walletPoints').textContent = stored.points
  qs('#pPoints').textContent = stored.points
  qs('#refPoints').textContent = stored.refPoints || 0
  qs('#refCount').textContent = stored.referrals || 0
  qs('#miniName').textContent = stored.name
}

(function handleReferralOnLoad(){
  const path = location.pathname
  if(path.includes('/ref/')){
    setTimeout(()=>{
      if(confirm(' „ «·œŒÊ· ⁄»— —«»ÿ ≈Õ«·…. ⁄‰œ «· ”ÃÌ· ”Ì„‰Õ ’«Õ» «·—«»ÿ +50 ‰ﬁÿ…. Â·  —Ìœ ≈‰‘«¡ Õ”«» «·¬‰ø')){}
    },800)
  }
})();