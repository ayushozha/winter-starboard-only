const start=l=>({l,x:[1,3,0][l],y:[3,3,3][l],tx:[3,1,3][l],ty:[1,1,0][l],r:0,n:[5,8,11][l],rocks:[[9,12,18,4],[7,14,17,9],[10,6,8,18]][l]})
const step=(s,i)=>({...s,r:(s.r+i)%4,x:s.x+(i?0:[0,1,0,-1][s.r]),y:s.y+(i?0:[-1,0,1,0][s.r]),n:s.n-1})
const labels=()=>['Forward','Turn ↻']
const won=s=>s.x===s.tx&&s.y===s.ty
const lost=s=>!won(s)&&(s.n===0||s.x<0||s.x>4||s.y<0||s.y>3||s.rocks.includes(5*s.y+s.x))
const status=s=>won(s)?'Safe in port.':lost(s)?'Off course! Undo to return to safe waters.':s.n+' fuel · Facing '+['north','east','south','west'][s.r]+' · Port '+String.fromCharCode(65+s.tx)+(s.ty+1)

export {start,step,won,lost,status,labels}
