(() => {
  const tabs = [...document.querySelectorAll('[data-project-tab]')];
  if (!tabs.length) return;
  const panels = [...document.querySelectorAll('[data-project-panel]')];
  const select = index => {
    tabs.forEach((tab, i) => {tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1;});
    panels.forEach((panel, i) => {panel.hidden = i !== index;});
  };
  document.documentElement.classList.add('tabs-ready');
  document.querySelector('.project-tabs').setAttribute('role','tablist');
  tabs.forEach((tab,index) => {
    tab.setAttribute('role','tab');
    const panel = panels[index];
    panel.setAttribute('role','tabpanel'); panel.setAttribute('aria-labelledby',tab.id);
    tab.addEventListener('click',()=>select(index));
    tab.addEventListener('keydown',event=>{
      let next;
      if(event.key === 'ArrowRight') next=(index+1)%tabs.length;
      else if(event.key === 'ArrowLeft') next=(index-1+tabs.length)%tabs.length;
      else if(event.key === 'Home') next=0;
      else if(event.key === 'End') next=tabs.length-1;
      else return;
      event.preventDefault(); select(next); tabs[next].focus();
    });
  });
  select(0);
})();