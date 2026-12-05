(function(){
  var t=document.getElementById('toTop');
  if(t){
    window.addEventListener('scroll',function(){
      if(window.scrollY>520){t.classList.add('show')}else{t.classList.remove('show')}
    },{passive:true});
    t.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
  }
  function pad(n){return n<10?'0'+n:''+n}
  var now=new Date();
  document.querySelectorAll('[data-day]').forEach(function(el){
    var off=parseInt(el.getAttribute('data-day'),10)||0;
    var d=new Date(now.getTime()+off*86400000);
    var pre=off===0?'今日 ':off===1?'明日 ':'';
    el.textContent=pre+pad(d.getMonth()+1)+'-'+pad(d.getDate());
  });
})();
