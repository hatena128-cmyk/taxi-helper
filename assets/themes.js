// 首頁「5 款外觀風格」切換：只換圖片，不載入外部資源
(function(){
  var box=document.getElementById('themeDemo'); if(!box) return;
  var img=document.getElementById('themeImg'); var theme='pastel', view='home';
  var names={pastel:'粉彩奶油',dark:'深色科技',metal:'金屬綠光',neon:'紫色霓虹',mecha:'軍規機甲'};
  function show(){
    img.src='img/themes/'+theme+'-'+view+'.jpg';
    img.alt=names[theme]+'風格的'+(view==='home'?'首頁':'設定頁');
    box.querySelectorAll('[data-theme]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.theme===theme)});
    box.querySelectorAll('[data-view]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.view===view)});
  }
  box.addEventListener('click',function(e){
    var b=e.target.closest('button'); if(!b) return;
    if(b.dataset.theme) theme=b.dataset.theme; if(b.dataset.view) view=b.dataset.view; show();
  });
  // 預先載入，切換時不閃
  Object.keys(names).forEach(function(t){['home','settings'].forEach(function(v){var i=new Image(); i.src='img/themes/'+t+'-'+v+'.jpg';})});
})();
