export function overlapsCircle(x,z,r,b){
 const nx=Math.max(b.x-b.w/2,Math.min(x,b.x+b.w/2)),nz=Math.max(b.z-b.d/2,Math.min(z,b.z+b.d/2));
 return (x-nx)**2+(z-nz)**2<r*r-1e-7;
}
export class CollisionWorld {
 constructor(){this.slopes=[];this.boxes=[];this.surfaces=[];this.bound=35;this.hazards=[];}
 add(x,y,z,w,h,d){const b={x,y,z,w,h,d,top:y+h/2,bottom:y-h/2};this.boxes.push(b);return b;}
 surface(x,z,w,d,y){this.surfaces.push({x,z,w,d,y});}
 support(x,z,feet=0,step=.43){let y=0;for(const fn of this.slopes)y=Math.max(y,fn(x,z));for(const s of this.surfaces)if(overlapsCircle(x,z,.49,s)&&s.y<=feet+step)y=Math.max(y,s.y);return y;}
 edgeDistance({x,z}){return this.bound-Math.max(Math.abs(x),Math.abs(z));}
 allowed(x,z,y,r=.48,height=2.35,ignore=null){
 if(Math.abs(x)>this.bound-r||Math.abs(z)>this.bound-r)return false;
 if(this.hazards.some(h=>h(x,z)))return false;
 for(const b of this.boxes){if(b===ignore||b.top<=y+.02||b.bottom>=y+height-.02)continue;if(overlapsCircle(x,z,r,b))return false;}
 return true;
 }
 move(pos,dx,dz,{radius=.48,height=2.35,step=.43,others=[]}={}){
 // Infinite-height boundary: keep tangential movement when sprinting or knocked back.
 const limit=this.bound-radius,clip=n=>Math.max(-limit,Math.min(limit,n));
 dx=clip(pos.x+dx)-pos.x;dz=clip(pos.z+dz)-pos.z;
 const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.15)),sx=dx/steps,sz=dz/steps;
 const attempt=(x,z)=>{const floor=this.support(x,z,pos.y,step);const y=Math.max(pos.y,floor);if(!this.allowed(x,z,y,radius,height)||others.some(o=>Math.hypot(x-o.x,z-o.z)<radius+o.r))return false;pos.x=x;pos.z=z; if(floor>pos.y)pos.y=floor;return true;};
 for(let i=0;i<steps;i++){if(!attempt(pos.x+sx,pos.z+sz)){attempt(pos.x+sx,pos.z);attempt(pos.x,pos.z+sz);}}
 return this.support(pos.x,pos.z,pos.y,step);
 }
 clear(){this.slopes=[];this.boxes=[];this.surfaces=[];this.hazards=[];}
}
