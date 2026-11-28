import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {PGlite} from '@electric-sql/pglite';

test('migrations and representative member/admin access policies',async()=>{
 const db=new PGlite();
 try {
  // Emulate the Supabase-provided roles, JWT identity and storage schema locally.
  await db.exec(`create role authenticated; create schema auth; create schema storage;
   create table auth.users(id uuid primary key);
   create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
   create table storage.buckets(id text primary key,name text,public boolean,file_size_limit bigint,allowed_mime_types text[]);
   create table storage.objects(id uuid default gen_random_uuid(),bucket_id text,name text);
   alter table storage.objects enable row level security;
   create function storage.foldername(name text) returns text[] language sql immutable as $$select string_to_array(name,'/')$$;
   grant usage on schema auth,storage,public to authenticated;
   grant select,insert,update,delete on storage.objects to authenticated;
   alter default privileges in schema public grant select,insert,update,delete on tables to authenticated;`);
  const dir=new URL('../supabase/migrations/',import.meta.url);
  for(const file of (await readdir(dir)).sort())await db.exec(await readFile(new URL(file,dir),'utf8'));
  const a='10000000-0000-0000-0000-000000000001',b='10000000-0000-0000-0000-000000000002',p='20000000-0000-0000-0000-000000000001';
  await db.exec(`insert into auth.users values('${a}'),('${b}'); insert into public.profiles(id,handle,trade) values('${a}','craft_a','Electrical'),('${b}','craft_b','Plumbing'); insert into public.admins values('${a}')`);
  const as=async(id:string)=>db.exec(`reset role; set role authenticated; set request.jwt.claim.sub='${id}'`);
  await as(a);await db.exec(`insert into public.posts(id,title,body) values('${p}','Field work','Details')`);
  await assert.rejects(db.exec(`insert into public.install_ratings(post_id,craftsmanship,code,layout,cleanliness) values('${p}',9,9,9,9)`));
  await as(b);await assert.rejects(db.exec(`insert into public.ahj_verifications(user_id,jurisdiction) values('${b}','Local')`));
  await assert.rejects(db.exec(`insert into public.install_ratings(post_id,craftsmanship,code,layout,cleanliness) values('${p}',11,9,9,9)`));
  await db.exec(`insert into public.install_ratings(post_id,craftsmanship,code,layout,cleanliness) values('${p}',10,8,6,4)`);
  assert.equal(Number((await db.query<{average_score:string}>(`select average_score from public.install_scores`)).rows[0].average_score),72);
  await assert.rejects(db.exec(`insert into public.install_ratings(post_id,craftsmanship,code,layout,cleanliness) values('${p}',9,9,9,9)`));
  await db.exec(`insert into public.comments(post_id,body) values('${p}','Nice work')`);
  assert.equal((await db.query(`select * from public.notifications`)).rows.length,0);
  await as(a);assert.equal((await db.query(`select * from public.notifications`)).rows.length,2);
  await db.exec(`insert into public.ahj_verifications(user_id,jurisdiction) values('${b}','Local')`);
  await as(b);assert.equal((await db.query(`select * from public.ahj_verifications`)).rows.length,1);
 } finally {await db.close()}
});
