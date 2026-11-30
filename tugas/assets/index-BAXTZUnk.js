(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={namaAplikasi:`Daftar Tugas Kuliah TGR`,versi:`1.0.0`,pembuat:`Tegar Raditya Islamifasha`,storageKey:`tugas-kuliah-tgr`};function t(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{console.warn(`Gagal menyimpan ke localStorage`)}}function n(e,t){try{let n=localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}}var r=class{items;constructor(e=[]){this.items=e}semua(){return[...this.items]}cari(e){return this.items.find(t=>t.id===e)}tambah(e){this.items.push(e)}ubah(e,t){this.items=this.items.map(n=>n.id===e?{...n,...t}:n)}hapus(e){this.items=this.items.filter(t=>t.id!==e)}idBaru(){return this.items.reduce((e,t)=>Math.max(e,t.id),0)+1}},i=[`Manajemen Basis Data`,`Jaringan Komputer`,`Pengembangan Aplikasi Web`,`Interaksi Manusia dan Komputer`,`Manajemen Proyek Perangkat Lunak`,`Kewirausahaan & Etika Bisnis`,`Pengembangan Aplikasi Mobile`],a=[`Rendah`,`Sedang`,`Tinggi`],o=[{id:1,judul:`Aplikasi Tugas dengan TypeScript & Vite`,mataKuliah:`Pengembangan Aplikasi Web`,deskripsi:`Tugas Pertemuan 6: CRUD tugas, Git, npm, env.`,deadline:`2026-12-07`,prioritas:`Tinggi`,status:`Belum Selesai`,selesai:!1,dibuatPada:Date.now()},{id:2,judul:`Rancangan UI aplikasi keuangan di Figma`,mataKuliah:`Interaksi Manusia dan Komputer`,deskripsi:`Project design UAS kelompok.`,deadline:`2026-12-14`,prioritas:`Sedang`,status:`Belum Selesai`,selesai:!1,dibuatPada:Date.now()},{id:3,judul:`Packet Tracer ITN`,mataKuliah:`Jaringan Komputer`,deskripsi:`Skills assessment Netacad.`,deadline:`2026-11-25`,prioritas:`Rendah`,status:`Selesai`,selesai:!0,dibuatPada:Date.now()}],s=new r(n(e.storageKey,o)),c=`Semua`,l=``,u=null;function d(e){let t=document.querySelector(e);if(!t)throw Error(`Elemen ${e} tidak ditemukan`);return t}function f(e){let t={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`};return e.replace(/[&<>"']/g,e=>t[e])}function p(e){return e?new Date(e+`T00:00:00`).toLocaleDateString(`id-ID`,{day:`numeric`,month:`short`,year:`numeric`}):`-`}function m(e){let t=new Date;t.setHours(0,0,0,0);let n=new Date(e+`T00:00:00`);return Math.round((n.getTime()-t.getTime())/864e5)}function h(){t(e.storageKey,s.semua())}document.title=e.namaAplikasi,d(`#app`).innerHTML=`
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="../">← pawpaw.click</a>
      <span class="brand-title">${f(e.namaAplikasi)}</span>
      <span class="badge-versi">v${f(e.versi)}</span>
    </div>
  </header>

  <main class="wrap">
    <section class="stats" id="stats"></section>

    <section class="card">
      <h2 id="form-judul">Tambah Tugas Baru</h2>
      <form id="form-tugas" autocomplete="off">
        <div class="grid">
          <label class="full">Judul tugas
            <input name="judul" required maxlength="100" placeholder="mis. Laporan praktikum 5" />
          </label>
          <label>Mata kuliah
            <select name="mataKuliah" required>
              ${i.map(e=>`<option>${f(e)}</option>`).join(``)}
            </select>
          </label>
          <label>Deadline
            <input type="date" name="deadline" required />
          </label>
          <label>Prioritas
            <select name="prioritas">
              ${a.map(e=>`<option ${e===`Sedang`?`selected`:``}>${e}</option>`).join(``)}
            </select>
          </label>
          <label class="full">Deskripsi (opsional)
            <textarea name="deskripsi" rows="2" maxlength="300" placeholder="Catatan singkat"></textarea>
          </label>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary" id="btn-simpan">Tambah Tugas</button>
          <button type="button" class="btn btn-ghost" id="btn-batal" hidden>Batal Edit</button>
        </div>
      </form>
    </section>

    <section class="card">
      <div class="list-head">
        <h2>Daftar Tugas</h2>
        <input type="search" id="cari" placeholder="Cari tugas…" />
      </div>
      <div class="filters" id="filters"></div>
      <ul class="list" id="list"></ul>
    </section>
  </main>

  <footer class="foot">
    ${f(e.namaAplikasi)} v${f(e.versi)} · dibuat oleh ${f(e.pembuat)}
    · TypeScript + Vite
  </footer>
`;var g=d(`#form-tugas`),_=d(`#btn-simpan`),v=d(`#btn-batal`),y=d(`#form-judul`);function b(){let e=s.semua(),t=e.filter(e=>e.selesai).length,n=e.length-t,r=e.length?Math.round(t/e.length*100):0;d(`#stats`).innerHTML=`
    <div class="stat"><span class="stat-num">${e.length}</span><span>Total</span></div>
    <div class="stat"><span class="stat-num warn">${n}</span><span>Belum Selesai</span></div>
    <div class="stat"><span class="stat-num ok">${t}</span><span>Selesai</span></div>
    <div class="stat progress-stat">
      <span>Progres ${r}%</span>
      <div class="bar"><div class="bar-fill" style="width:${r}%"></div></div>
    </div>
  `;let i=[`Semua`,`Belum Selesai`,`Selesai`];d(`#filters`).innerHTML=i.map(e=>`<button class="chip ${e===c?`active`:``}" data-filter="${e}">${e}</button>`).join(``);let a=e.filter(e=>c===`Semua`||e.status===c).filter(e=>(e.judul+` `+e.mataKuliah+` `+e.deskripsi).toLowerCase().includes(l)).sort((e,t)=>Number(e.selesai)-Number(t.selesai)||e.deadline.localeCompare(t.deadline)),o=d(`#list`);o.innerHTML=a.length===0?`<li class="empty">Belum ada tugas di sini.</li>`:a.map(e=>{let t=m(e.deadline),n=e.selesai?``:t<0?`<span class="due late">Terlambat ${-t} hari</span>`:t===0?`<span class="due late">Hari ini</span>`:`<span class="due">${t} hari lagi</span>`;return`
      <li class="item ${e.selesai?`done`:``} ${u===e.id?`editing`:``}">
        <label class="check" title="Ubah status">
          <input type="checkbox" data-aksi="toggle" data-id="${e.id}" ${e.selesai?`checked`:``} />
          <span></span>
        </label>
        <div class="item-body">
          <div class="item-title">${f(e.judul)}</div>
          <div class="item-meta">
            <span class="mk">${f(e.mataKuliah)}</span>
            <span>📅 ${p(e.deadline)}</span>
            ${n}
          </div>
          ${e.deskripsi?`<p class="item-desc">${f(e.deskripsi)}</p>`:``}
          <div class="tags">
            <span class="status ${e.selesai?`status-ok`:`status-wait`}">${e.status}</span>
            <span class="prio prio-${e.prioritas.toLowerCase()}">${e.prioritas}</span>
          </div>
        </div>
        <div class="item-actions">
          <button class="btn btn-small" data-aksi="edit" data-id="${e.id}">Edit</button>
          <button class="btn btn-small btn-danger" data-aksi="hapus" data-id="${e.id}">Hapus</button>
        </div>
      </li>`}).join(``)}function x(){let e=new FormData(g);return{judul:String(e.get(`judul`)??``).trim(),mataKuliah:String(e.get(`mataKuliah`)??i[0]),deskripsi:String(e.get(`deskripsi`)??``).trim(),deadline:String(e.get(`deadline`)??``),prioritas:e.get(`prioritas`)??`Sedang`}}function S(){g.reset(),u=null,y.textContent=`Tambah Tugas Baru`,_.textContent=`Tambah Tugas`,v.hidden=!0}function C(e){let t=s.cari(e);t&&(u=e,g.elements.namedItem(`judul`).value=t.judul,g.elements.namedItem(`mataKuliah`).value=t.mataKuliah,g.elements.namedItem(`deadline`).value=t.deadline,g.elements.namedItem(`prioritas`).value=t.prioritas,g.elements.namedItem(`deskripsi`).value=t.deskripsi,y.textContent=`Edit Tugas`,_.textContent=`Simpan Perubahan`,v.hidden=!1,g.scrollIntoView({behavior:`smooth`,block:`start`}),b())}g.addEventListener(`submit`,e=>{e.preventDefault();let t=x();t.judul&&t.deadline&&(u===null?s.tambah({...t,id:s.idBaru(),status:`Belum Selesai`,selesai:!1,dibuatPada:Date.now()}):s.ubah(u,t),h(),S(),b())}),v.addEventListener(`click`,()=>{S(),b()}),d(`#list`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-aksi]`);if(!t||t.dataset.aksi===`toggle`)return;let n=Number(t.dataset.id);if(t.dataset.aksi===`edit`&&C(n),t.dataset.aksi===`hapus`){let e=s.cari(n);e&&confirm(`Hapus tugas "${e.judul}"?`)&&(s.hapus(n),u===n&&S(),h(),b())}}),d(`#list`).addEventListener(`change`,e=>{let t=e.target;if(t.dataset.aksi!==`toggle`)return;let n=t.checked;s.ubah(Number(t.dataset.id),{selesai:n,status:n?`Selesai`:`Belum Selesai`}),h(),b()}),d(`#filters`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-filter]`);t&&(c=t.dataset.filter,b())}),d(`#cari`).addEventListener(`input`,e=>{l=e.target.value.toLowerCase().trim(),b()}),b();