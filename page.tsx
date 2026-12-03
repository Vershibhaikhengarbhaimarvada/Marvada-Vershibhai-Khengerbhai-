"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { getSupabase } from "@/lib/supabase/client";

type Product = { id: string; name: string; description: string | null; price_inr: number; category: string; image_url: string | null; status: string; seller_id: string };
type Profile = { id: string; display_name: string | null; role: "customer" | "seller" | "business_owner" | "admin" };
const categories = ["All", "Fashion", "Electronics", "Home & Living", "Beauty", "Food & Grocery", "Local Products", "Other"];
const supabase = getSupabase();

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [displayName, setDisplayName] = useState("");
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup"); const [role, setRole] = useState<"customer" | "seller" | "business_owner">("customer");
  const [notice, setNotice] = useState(""); const [busy, setBusy] = useState(false); const [search, setSearch] = useState(""); const [category, setCategory] = useState("All");
  const [showSell, setShowSell] = useState(false); const [name, setName] = useState(""); const [description, setDescription] = useState(""); const [price, setPrice] = useState(""); const [newCategory, setNewCategory] = useState("Local Products"); const [imageUrl, setImageUrl] = useState("");
  const configured = Boolean(supabase);

  async function loadProducts() {
    if (!supabase) return;
    const { data, error } = await supabase.from("products").select("id,name,description,price_inr,category,image_url,status,seller_id").eq("status", "approved").order("created_at", { ascending: false });
    if (error) setNotice(error.message); else setProducts((data || []) as Product[]);
  }
  async function loadProfile() {
    if (!supabase) return;
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setProfile(null); return; }
    const { data } = await supabase.from("profiles").select("id,display_name,role").eq("id", user.id).maybeSingle();
    if (data) setProfile(data as Profile);
  }
  useEffect(() => {
    loadProducts(); loadProfile();
    if (!supabase) return;
    const { data: listener } = supabase.auth.onAuthStateChange(() => { loadProfile(); });
    return () => listener.subscription.unsubscribe();
  }, []);

  const filtered = useMemo(() => products.filter(p => (category === "All" || p.category === category) && `${p.name} ${p.description || ""}`.toLowerCase().includes(search.toLowerCase())), [products, category, search]);

  async function handleAuth(e: FormEvent) {
    e.preventDefault(); if (!supabase) return; setBusy(true); setNotice("");
    if (authMode === "signup") {
      const { error } = await supabase.auth.signUp({ email, password, options: { data: { display_name: displayName, role } } });
      setNotice(error ? error.message : "Account created. Check your email to confirm, then sign in.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setNotice(error ? error.message : "Signed in successfully."); await loadProfile();
    }
    setBusy(false);
  }
  async function signOut() { if (!supabase) return; await supabase.auth.signOut(); setProfile(null); setNotice("You are signed out."); }
  async function submitProduct(e: FormEvent) {
    e.preventDefault(); if (!supabase || !profile) return; setBusy(true); setNotice("");
    const { error } = await supabase.from("products").insert({ seller_id: profile.id, name, description, category: newCategory, price_inr: Number(price), image_url: imageUrl || null });
    setNotice(error ? error.message : "Product submitted for admin approval. It will appear in the shop after approval.");
    if (!error) { setName(""); setDescription(""); setPrice(""); setImageUrl(""); setShowSell(false); }
    setBusy(false);
  }
  async function approveProduct(id: string) {
    if (!supabase) return; const { error } = await supabase.from("products").update({ status: "approved" }).eq("id", id);
    setNotice(error ? error.message : "Product approved."); await loadProducts();
  }
  const [pending, setPending] = useState<Product[]>([]);
  async function loadPending() { if (!supabase || profile?.role !== "admin") return; const { data, error } = await supabase.from("products").select("id,name,description,price_inr,category,image_url,status,seller_id").eq("status", "pending").order("created_at"); if (error) setNotice(error.message); else setPending((data || []) as Product[]); }
  useEffect(() => { if (profile?.role === "admin") loadPending(); }, [profile]);

  return <main className="page">
    <header className="topbar"><a className="brand" href="#home">ONEHUB<span>GLOBAL</span></a><nav><a href="#products">Shop</a><a href="#sell">Sell</a><a href="#account">Account</a></nav></header>
    <section id="home" className="hero"><div className="eyebrow">INDIA FIRST · WORLD NEXT</div><h1>Everything.<br/><em>Everyone.</em><br/>Everywhere.</h1><p>Discover products from independent sellers and growing businesses. One marketplace, many possibilities.</p><div className="actions"><a className="primary" href="#products">Explore marketplace</a><a className="secondary" href="#sell">Start selling</a></div><div className="heroNote">ONEHUB GLOBAL · BUILT FOR INDIA, DESIGNED FOR THE WORLD</div></section>
    <section id="categories" className="section"><div className="sectionHead"><div><div className="eyebrow">EXPLORE</div><h2>Shop by category</h2></div><span>India launch</span></div><div className="categories">{categories.slice(1).map((c,i)=><button className="category" key={c} onClick={()=>{setCategory(c);document.getElementById("products")?.scrollIntoView({behavior:"smooth"});}}><div className="catIcon">{["✳","▣","⌂","✿","◉","◇","＋"][i]}</div><b>{c}</b></button>)}</div></section>
    <section id="products" className="section products"><div className="sectionHead"><div><div className="eyebrow">MARKETPLACE</div><h2>Discover products</h2></div><span>{configured ? `${filtered.length} products` : "Preview mode"}</span></div>
      <div className="shopTools"><input aria-label="Search products" placeholder="Search products..." value={search} onChange={e=>setSearch(e.target.value)}/><select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select><button className="secondary" onClick={()=>{setCategory("All");setSearch("");}}>Clear</button></div>
      {filtered.length ? <div className="productGrid">{filtered.map(p=><article className="productCard" key={p.id}>{p.image_url ? <img src={p.image_url} alt={p.name}/> : <div className="productPlaceholder">ONEHUB</div>}<div className="productInfo"><small>{p.category}</small><h3>{p.name}</h3><p>{p.description}</p><b>₹{Number(p.price_inr).toLocaleString("en-IN")}</b></div></article>)}</div> : <div className="empty"><div className="emptyIcon">＋</div><h3>{configured ? "No approved products yet" : "Marketplace setup in progress"}</h3><p>{configured ? "Products submitted by sellers will appear here after admin approval." : "Connect the Supabase project to display live products from the marketplace."}</p></div>}
    </section>
    <section id="sell" className="seller"><div><div className="eyebrow">FOR SELLERS & BUSINESSES</div><h2>Bring your business to ONEHUB.</h2><p>List your products and reach customers through one growing marketplace.</p></div><button className="primary" onClick={()=>{setShowSell(!showSell);document.getElementById("account")?.scrollIntoView({behavior:"smooth"});}}>List a product</button></section>
    <section id="account" className="section account"><div className="eyebrow">YOUR ONEHUB</div><h2>One platform. Three roles.</h2><div className="roles"><div><b>Customer</b><p>Discover and shop products.</p></div><div><b>Seller</b><p>List products for approval.</p></div><div><b>Business Owner</b><p>Represent your business on ONEHUB.</p></div></div>
      {!configured ? <p className="setup">Database connection is not configured yet. Add Supabase URL and Publishable Key in Vercel settings to activate accounts and live listings.</p> : profile ? <div className="authPanel"><p>Signed in as <b>{profile.display_name || profile.role}</b> · {profile.role}</p><button className="secondary" onClick={signOut}>Sign out</button>{showSell && <form className="formGrid" onSubmit={submitProduct}><h3>Submit a product</h3><input required placeholder="Product name" value={name} onChange={e=>setName(e.target.value)}/><textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)}/><select value={newCategory} onChange={e=>setNewCategory(e.target.value)}>{categories.slice(1).map(c=><option key={c}>{c}</option>)}</select><input required type="number" min="1" step="0.01" placeholder="Price in INR" value={price} onChange={e=>setPrice(e.target.value)}/><input type="url" placeholder="Product image URL (optional)" value={imageUrl} onChange={e=>setImageUrl(e.target.value)}/><button className="primary" disabled={busy}>Submit for approval</button></form>}</div> : <form className="authPanel" onSubmit={handleAuth}><h3>{authMode === "signup" ? "Create your ONEHUB account" : "Welcome back"}</h3>{authMode === "signup" && <><input required placeholder="Your name" value={displayName} onChange={e=>setDisplayName(e.target.value)}/><select value={role} onChange={e=>setRole(e.target.value as typeof role)}><option value="customer">Customer</option><option value="seller">Seller</option><option value="business_owner">Business Owner</option></select></>}<input required type="email" placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)}/><input required minLength={8} type="password" placeholder="Password (minimum 8 characters)" value={password} onChange={e=>setPassword(e.target.value)}/><button className="primary" disabled={busy}>{busy ? "Please wait..." : authMode === "signup" ? "Create account" : "Sign in"}</button><button type="button" className="textButton" onClick={()=>setAuthMode(authMode === "signup" ? "login" : "signup")}>{authMode === "signup" ? "Already registered? Sign in" : "New here? Create account"}</button></form>}
      {profile?.role === "admin" && <div className="adminPanel"><h3>Admin · Pending product approvals</h3>{pending.length ? pending.map(p=><div className="pendingRow" key={p.id}><span>{p.name} · ₹{p.price_inr}</span><button className="primary" onClick={()=>approveProduct(p.id)}>Approve</button></div>) : <p>No pending products.</p>}</div>}
      {notice && <p className="notice" role="status">{notice}</p>}
    </section>
    <footer>© {new Date().getFullYear()} ONEHUB Global. Built for India, designed for the world.</footer>
  </main>;
}
