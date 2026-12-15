"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const byId = id => document.getElementById(id);
    const form = byId("logForm"), list = byId("logList"), search = byId("searchLogs");
    const date = byId("logDate"), entry = byId("logEntry"), status = byId("logStatus");
    const modal = byId("deleteModal"), pagination = byId("pagination");
    const labels = {"in-progress":"In Progress", completed:"Completed", waiting:"Waiting for Parts", "customer-action":"Customer Action Required"};
    const validStatus = value => Object.hasOwn(labels, value);
    const today = () => {
        const d = new Date();
        return [d.getFullYear(), String(d.getMonth()+1).padStart(2,"0"), String(d.getDate()).padStart(2,"0")].join("-");
    };
    let logs = [], filter = "all", page = 1, pendingDelete = null, editing = null, storageOK = true;
    const notice = document.createElement("p");
    notice.setAttribute("role", "status");
    form.append(notice);
    try {
        const raw = JSON.parse(localStorage.getItem("logs") ?? "[]");
        if (!Array.isArray(raw) || raw.some(x => !x || typeof x.entry !== "string" || typeof x.date !== "string")) throw new Error("Invalid stored logs");
        logs = raw.map(x => ({date:x.date, entry:x.entry, status:validStatus(x.status)?x.status:"in-progress"}));
    } catch {
        storageOK = false;
        notice.textContent = "Saved logs could not be read. Original storage has been preserved; editing is disabled.";
        form.querySelector('button[type="submit"]').disabled = true;
        byId("exportDataBtn").setAttribute("aria-disabled", "true");
    }
    const persist = next => {
        if (!storageOK) return false;
        try {
            localStorage.setItem("logs", JSON.stringify(next));
            logs = next;
            notice.textContent = "";
            return true;
        } catch {
            notice.textContent = "Could not save changes. Existing entries are unchanged.";
            return false;
        }
    };
    const resetForm = () => {
        editing = null;
        form.reset();
        date.value = today();
        form.querySelector('button[type="submit"]').textContent = "Save Entry";
    };
    const closeModal = () => { pendingDelete = null; modal.classList.remove("active"); };
    const render = () => {
        const query = search.value.trim().toLowerCase();
        const matches = logs.map((log,index)=>({log,index})).filter(({log}) =>
            (filter==="all" || log.status===filter) &&
            [log.entry,log.date,labels[log.status]].some(x=>x.toLowerCase().includes(query))
        ).sort((a,b)=>b.log.date.localeCompare(a.log.date) || b.index-a.index);
        const pages = Math.max(1,Math.ceil(matches.length/20));
        page = Math.min(page,pages);
        list.replaceChildren();
        for (const {log,index} of matches.slice((page-1)*20,page*20)) {
            const item = byId("logItemTemplate").content.firstElementChild.cloneNode(true);
            item.querySelector(".log-date").textContent = log.date;
            item.querySelector(".log-text").textContent = log.entry;
            item.querySelector(".log-status").textContent = labels[log.status];
            item.querySelector(".edit-btn").addEventListener("click", () => {
                editing = index; date.value = log.date; entry.value = log.entry; status.value = log.status;
                form.querySelector('button[type="submit"]').textContent = "Save Changes"; entry.focus();
            });
            item.querySelector(".delete-btn").addEventListener("click", () => {
                pendingDelete = index; modal.classList.add("active"); byId("cancelDelete").focus();
            });
            list.append(item);
        }
        if (!matches.length) {
            const empty = document.createElement("li"); empty.textContent = "No matching entries."; list.append(empty);
        }
        pagination.replaceChildren();
        if (pages > 1) {
            for (const [label, delta] of [["Previous",-1],["Next",1]]) {
                const button = document.createElement("button"); button.className = "btn btn-sm"; button.textContent = label;
                button.disabled = page+delta<1 || page+delta>pages;
                button.addEventListener("click",()=>{page+=delta; render();}); pagination.append(button);
            }
            const indicator = document.createElement("span"); indicator.textContent = " Page "+page+" of "+pages; pagination.append(indicator);
        }
    };
    date.value = today();
    form.addEventListener("submit", e => {
        e.preventDefault();
        if (!storageOK || !entry.value.trim() || !date.value || !validStatus(status.value)) return;
        const log = {date:date.value, entry:entry.value.trim(), status:status.value};
        const next = logs.slice();
        if (editing === null) next.push(log); else next[editing] = log;
        if (persist(next)) {resetForm(); page=1; render();}
    });
    search.addEventListener("input",()=>{page=1;render();});
    byId("clearSearch").addEventListener("click",()=>{search.value="";page=1;render();});
    for (const button of document.querySelectorAll(".filter-btn")) {
        button.addEventListener("click",()=>{
            filter=button.dataset.filter; page=1;
            for (const other of document.querySelectorAll(".filter-btn")) other.classList.toggle("active",other===button);
            render();
        });
    }
    byId("cancelDelete").addEventListener("click",closeModal);
    byId("confirmDelete").addEventListener("click",()=>{
        if (pendingDelete === null) return;
        const removed = pendingDelete;
        if (persist(logs.filter((_,i)=>i!==removed))) {
            if (editing===removed) resetForm(); else if (editing!==null && editing>removed) editing--;
            closeModal(); render();
        }
    });
    document.addEventListener("keydown", e=>{if(e.key==="Escape")closeModal();});
    const setTheme = dark => {
        document.body.classList.toggle("dark-mode", dark);
        byId("darkModeToggle").setAttribute("aria-pressed",String(dark));
    };
    try {setTheme(localStorage.getItem("progressTheme")==="dark");} catch {setTheme(false);}
    byId("darkModeToggle").addEventListener("click",()=>{
        const dark = !document.body.classList.contains("dark-mode"); setTheme(dark);
        try {localStorage.setItem("progressTheme",dark?"dark":"light");} catch {/* UI still works */}
    });
    byId("exportDataBtn").addEventListener("click", e=>{
        e.preventDefault(); if(!storageOK)return;
        const url=URL.createObjectURL(new Blob([JSON.stringify(logs,null,2)],{type:"application/json"}));
        const link=document.createElement("a");link.href=url;link.download="progresssync-"+today()+".json";
        document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    });
    render();
});
