const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const dot=(x,y,r,col,stroke='none',w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
const rect=(x,y,w,h,col,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+col+'"/>'
const path=(d,col,stroke='none',w=3)=>'<path d="'+d+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
const txt=(s,x,y,n,col)=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" text-anchor="middle" font-family="Trebuchet MS,Arial,sans-serif" font-weight="900" fill="'+col+'">'+s+'</text>'
const at=(x,y,art,r=0,k=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')">'+art+'</g>'
const sky=(c,d)=>'<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient></defs>'+rect(0,0,700,520,'url(#sky)')
const stars=(n,col,depth=510)=>repeat(n,i=>dot((i*317.37)%704,(i*i*72.3+44)%depth,.9+i%3,col))


function scene(s){
 const sea='#075670',sand='#fff2d7',red='#da4127'
 const cell=(x,y,shape,r=0)=>at(116+119*x,97+110*y,shape,r)
 const tower=path('M-28 33L-14-35H14L28 33Z',sand)+path('M-21 0H21L25 19H-26Z',red)+rect(-20,-43,40,21,'#ffcb46')+path('M-29-43L0-61L29-43Z',red)+rect(-7,18,14,15,sea)
 return sky('#083c59','#069189')+repeat(64,i=>at(i*37%710,i*i*19%520,path('M-10 0Q-5 8 0 0Q6 8 12 0','none','#9af5e766',3)))+repeat(20,i=>cell(i%5,Math.floor(i/5),rect(-56,-51,112,102,'#86e8ef22',12)+(s.rocks.includes(i)?path('M-45 25L-16-30 6-10 15-27 42 25Z','#12334b',sand,4):'')))+repeat(5,i=>txt('ABCDE'[i],116+119*i,34,26,sand))+repeat(4,i=>txt(i+1,27,101+110*i,26,sand))+cell(s.tx,s.ty,tower)+cell(s.x,s.y,path('M-23 35Q-31-11 0-41Q31-11 23 35Z',red,sand,6)+rect(-14,-4,28,22,sand,5)+path('M-22 47L-31 56M22 47L31 56','none',sand,5),90*s.r)+txt('FUEL   '+s.n,347,505,24,sand)
}

export {scene}
