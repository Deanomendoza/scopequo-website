const reply=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
export async function onRequestPost({request,env}) {
 const origin=request.headers.get('Origin');
 if(origin!==new URL(request.url).origin)return reply({error:'Please submit the form from this website.'},403);
 if(!request.headers.get('Content-Type')?.includes('application/json'))return reply({error:'Invalid request.'},415);
 if(Number(request.headers.get('Content-Length')||0)>2048)return reply({error:'Request too large.'},413);
 let data;try{const raw=await request.text();if(raw.length>2048)return reply({error:'Request too large.'},413);data=JSON.parse(raw)}catch{return reply({error:'Invalid request.'},400)}
 if(!data||typeof data!=='object')return reply({error:'Invalid request.'},400);
 if(data.website)return reply({ok:true});
 const email=typeof data.email==='string'?data.email.trim().toLowerCase():'';
 if(email.length>254||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return reply({error:'Please enter a valid email address.'},400);
 if(!env.WAITLIST)return reply({error:'Early-access registration is temporarily unavailable. Please try again shortly.'},503);
 try{await env.WAITLIST.prepare('INSERT INTO early_access (email) VALUES (?) ON CONFLICT(email) DO NOTHING').bind(email).run();return reply({ok:true})}catch{return reply({error:'We couldn’t save your request. Please try again shortly.'},503)}
}
export function onRequest(){return reply({error:'Method not allowed.'},405)}
