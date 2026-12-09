export const AUTH_SESSION_KEY='playsig-auth-session-v1';
export const AUTH_SESSION_MS=8*60*60*1000;

export function readAuthSession(storage=localStorage,now=Date.now()){
  try{
    const session=JSON.parse(storage.getItem(AUTH_SESSION_KEY)||'null');
    return session?.userId&&Number.isFinite(session.expiresAt)&&session.expiresAt>now?session:null;
  }catch{return null;}
}

export function isAuthSessionExpired(storage=localStorage,now=Date.now()){
  try{const session=JSON.parse(storage.getItem(AUTH_SESSION_KEY)||'null');return !!session?.userId&&Number.isFinite(session.expiresAt)&&session.expiresAt<=now;}
  catch{return false;}
}

export function startAuthSession(userId,storage=localStorage,now=Date.now()){
  const session={userId,expiresAt:now+AUTH_SESSION_MS};
  storage.setItem(AUTH_SESSION_KEY,JSON.stringify(session));
  return session;
}

export function clearAuthSession(storage=localStorage){storage.removeItem(AUTH_SESSION_KEY);}
