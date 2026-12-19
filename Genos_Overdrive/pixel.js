const alphabet={
'~':'00000916000000','*':'000a041f040a00','À':'08040e111f1111','’':'04040800000000',
A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',D:'1e11111111111e',E:'1f10101e10101f',F:'1f10101e101010',G:'0f10101711110f',H:'1111111f111111',I:'1f04040404041f',J:'0702020212120c',K:'11121418141211',L:'1010101010101f',M:'111b1515111111',N:'11191915131311',O:'0e11111111110e',P:'1e11111e101010',Q:'0e11111115120d',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',U:'1111111111110e',V:'111111110a0a04',W:'1111111515150a',X:'11110a040a1111',Y:'11110a04040404',Z:'1f01020408101f',
0:'0e11131519110e',1:'040c040404040e',2:'0e11010204081f',3:'1e01010e01011e',4:'02060a121f0202',5:'1f101e0101110e',6:'0e10101e11110e',7:'1f010204080808',8:'0e11110e11110e',9:'0e11110f01010e','!':'04040404040004','?':'0e110102040004','-':'0000001f000000','+':'0004041f040400','/':'01010204081010','.':'00000000000606',':':'00040400040400',"'":'04040800000000',',':'00000000000408','•':'00040e1f0e0400','>':'08100402040810','<':'02040810080402'
}
function label(t,x,y,size,color='#fff',align='center',g=c,bold=.16){
 const s=size/7,w=(t.length*6-1+bold)*s;
 x-=align=='left'?0:align=='right'?w:w/2;
 y-=size/2;
 g.fillStyle=color;
 for(let ch of t.toUpperCase()){
 const map=alphabet[ch];
 if(map)for(let i=0;i<7;i++){
 let row=parseInt(map.slice(i*2,i*2+2),16)
 for(let j=0;j<5;j++)if(row&(16>>j)){
 let a=Math.round(x+j*s),b=Math.round(y+i*s);
 g.fillRect(a,b,Math.round(x+(j+1+bold)*s)-a,Math.round(y+(i+1)*s)-b)
 }}
 x+=6*s
 }
}
function rect(x,y,w,h,color,g=c){g.fillStyle=color;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
function box(x,y,w,h,r,color,g=c){
 rect(x+r,y,w-2*r,h,color,g);rect(x,y+r,w,h-2*r,color,g);rect(x+r/2,y+r/2,w-r,h-r,color,g)
}
const makeCanvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
function titleArt(){
 const a=makeCanvas(576,72),g=a.getContext('2d');
 const letters=['0111100/1100000/1100000/1101110/1100110/1100110/0111100','1111110/1100000/1100000/1111100/1100000/1100000/1111110','1100110/1110110/1110110/1111110/1101110/1101110/1100110','0111100/1100110/1100110/1100110/1100110/1100110/0111100','0111110/1100000/1100000/0111100/0000110/0000110/1111100','0000000/0000000/0000000/0000000/0000000/0000000/0000000','1100110/1100110/1100110/1100110/1100110/0111100/0011000','1111100/1100110/1100110/1111100/1101100/1100110/1100110','1111100/1100110/1100110/1100110/1100110/1100110/1111100','1111000/0110000/0110000/0110000/0110000/0110000/1111000'];
 let at=28;
 let bars=[]
 for(const [i,n] of [0,1,2,3,4,5,3,6,1,7,8,7,9,6,1].entries()){
 let rows=letters[n].split('/');
 for(let y=0;y<42;y++){
 let row=rows[Math.floor(y/6)];
 for(let j=0;j<7;j++)if(row[j]=='1')bars.push([at+j*5+Math.floor((42-y)/4),y+9,i<5])
 }
 at+=n==5?13:n==9?25:35
 }
 const offset=Math.round((576-at-4)/2)
 for(let [d,dy,color] of [[5,5,'#09051f'],[4,4,'#ad599e'],[4,2,'#0e0637'],[3,0,'#09072a'],[1,0,'#fff5ff'],[0,0,'']]){
 for(let [x,y,blue] of bars){
 const pal=blue?['#ffffff','#afffff','#64f7ff','#20cdef','#1576d2','#293ba8','#21bfff','#67fbff']:['#fff4fc','#ffcff5','#ff97e4','#ff64bb','#ee238d','#c20c70','#ff3588','#ff8eb2'];
 const k=y-9;
 rect(x+offset-d,y+dy-d,5+d*2,1+d*2,color||pal[k<3?0:k<9?1:k<15?2:k<20?3:k<23?4:k<27?5:k<37?6:7],g)
 }}
 return a
}
const title=titleArt();
const cyan='#71fbff',gold='#ffdf62',pink='#ff639e',ink='#100932';
function buttonArt(t,primary,wide){
 let w=wide||Math.max(164,t.length*13+62),a=makeCanvas(w,48),g=a.getContext('2d')
 box(0,0,w,48,8,'#080523',g)
 box(2,2,w-4,44,6,primary?'#ff6436':'#413581',g)
 box(2,1,w-4,40,6,primary?'#fff5a2':'#82edfc',g)
 box(4,4,w-8,35,5,primary?'#ffcb36':'#15113e',g)
 box(6,5,w-12,14,3,primary?'#ffdc50':'#211951',g)
 if(primary)for(let j=0;j<6;j++)rect((w-(t.length*12+20))/2+j*2,15+j,2,13-j*2,ink,g)
 label(t,w/2+(primary?10:0),21,14,primary?ink:'#f3f5ff','center',g,.3)
 return a
}
