// src/lib/auth.ts
import { supabase } from "./supabase";

export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export async function requireAuth(): Promise<boolean> {
  const session = await getSession();
  if (!session) {
    window.location.hash = "#/login";
    return false;
  }
  return true;
}

export async function signInWithEmail(email: string) {
  // Magic link
  const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.origin + "/#/aluno" } });
  if (error) throw error;
  return true;
}

export async function signOut() {
  await supabase.auth.signOut();
  window.location.hash = "#/";
}
