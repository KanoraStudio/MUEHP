import {createClient} from '@supabase/supabase-js';
import {supabaseUrl,publishableKey,authRedirectReady} from './auth-config.js';

const client=authRedirectReady?createClient(supabaseUrl,publishableKey,{
  auth:{flowType:'implicit',detectSessionInUrl:true}
}):null;
const dialog=document.querySelector('#auth-dialog');
const form=dialog.querySelector('form');
const email=form.querySelector('input');
const submit=form.querySelector('[type=submit]');
const status=dialog.querySelector('[role=status]');
const signedIn=dialog.querySelector('#auth-session');
const identity=dialog.querySelector('#auth-identity');
const summary=document.querySelector('#auth-summary');
let revision=0;

function showUser(user){
  form.hidden=!!user;
  signedIn.hidden=!user;
  identity.textContent=user?.email||'';
  summary.textContent=user?'ログイン中 · '+(user.email||'アカウント'):'メールのリンクでログインできます。';
}
async function verifyUser(session){
  const current=++revision;
  if(!session){showUser(null);return;}
  const {data,error}=await client.auth.getUser();
  if(current!==revision) return;
  showUser(error?null:data.user);
}
document.querySelectorAll('[data-open-auth]').forEach(button=>{
  button.addEventListener('click',event=>{
    event.preventDefault();
    status.textContent=authRedirectReady?'':'メールログインは設定準備中です。';
    if(!dialog.open) dialog.showModal();
  });
});
dialog.querySelector('[data-close-auth]').addEventListener('click',()=>dialog.close());
form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!authRedirectReady) return;
  if(!form.reportValidity()) return;
  submit.disabled=true;
  status.textContent='送信中…';
  try{
    const {error}=await client.auth.signInWithOtp({
      email:email.value.trim(),
      options:{emailRedirectTo:location.origin+'/',shouldCreateUser:true}
    });
    status.textContent=error?'送信できませんでした。時間をおいて再度お試しください。':'メールを確認してログインリンクを開いてください。';
  }catch{
    status.textContent='通信できませんでした。接続を確認してください。';
  }finally{
    submit.disabled=false;
  }
});
dialog.querySelector('#auth-signout').addEventListener('click',async()=>{
  const button=dialog.querySelector('#auth-signout');
  button.disabled=true;
  try{
    const {error}=await client.auth.signOut({scope:'local'});
    if(error) throw error;
    showUser(null);
    status.textContent='ログアウトしました。';
  }catch{status.textContent='ログアウトできませんでした。';}
  finally{button.disabled=false;}
});
if(!authRedirectReady){
  form.hidden=true;
  summary.textContent='メールログインは設定準備中です。';
}else client.auth.onAuthStateChange((event,session)=>{
  // Run network verification outside the auth callback's lock.
  setTimeout(()=>verifyUser(session).catch(()=>showUser(null)),0);
  if(event==='SIGNED_IN' && location.hash==='') status.textContent='ログインしました。';
});
