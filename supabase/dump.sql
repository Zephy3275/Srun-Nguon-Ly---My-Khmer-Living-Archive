-- Archive dump made 2026-12-04 15:45 UTC
-- Your schemas, tables, functions, policies, triggers, grants and rows, plus storage bucket settings and policies.
-- No user accounts, no keys, no photo files. Email columns are replaced with placeholders.
begin;
set local check_function_bodies = off;
set local search_path = public, extensions;

create extension if not exists pgcrypto with schema extensions;
create extension if not exists "uuid-ossp" with schema extensions;

CREATE OR REPLACE FUNCTION public.is_reviewer()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select exists (select 1 from public.reviewers where user_id = (select auth.uid()));
$function$
;

CREATE OR REPLACE FUNCTION public.review_entry(entry_id uuid, decision text, note text DEFAULT NULL::text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if not public.is_reviewer() then
    return false;
  end if;
  if decision not in ('published', 'returned') then
    return false;
  end if;
  update public.entries
    set status = decision,
        review_note = case when decision = 'returned' then note else null end
    where id = entry_id
      and (status = 'pending'
           or (status = 'published' and decision = 'returned'));  -- new: a reviewer can take a published entry down
  return found;
end;
$function$
;

CREATE OR REPLACE FUNCTION public.set_entry_updated_at()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
begin
  if tg_op = 'INSERT' then
    -- a new entry has not been updated yet, whatever the browser sent
    new.updated_at := null;
  elsif (new.title, new.title_khmer, new.description, new.description_khmer,
         new.source, new.contributor, new.filling, new.shape, new.color,
         new.texture, new.sweetness, new.saltiness, new.photo_url)
        is distinct from
        (old.title, old.title_khmer, old.description, old.description_khmer,
         old.source, old.contributor, old.filling, old.shape, old.color,
         old.texture, old.sweetness, old.saltiness, old.photo_url) then
    -- the owner changed the entry's content
    new.updated_at := now();
  else
    -- only status / review_note moved (a reviewer's decision): keep the old value
    new.updated_at := old.updated_at;
  end if;
  return new;
end;
$function$
;

create table public.entries (
  id uuid default gen_random_uuid() not null,
  created_at timestamp with time zone default now() not null,
  owner uuid not null,
  title text not null,
  title_khmer text,
  description text not null,
  description_khmer text,
  source text not null,
  filling text not null,
  shape text not null,
  color text not null,
  texture text,
  sweetness integer,
  saltiness integer,
  photo_url text,
  contributor text,
  status text default 'pending'::text not null,
  review_note text,
  updated_at timestamp with time zone,
  constraint entries_pkey PRIMARY KEY (id)
);

create table public.reviewers (
  user_id uuid not null,
  constraint reviewers_pkey PRIMARY KEY (user_id)
);

insert into public.entries (id, created_at, owner, title, title_khmer, description, description_khmer, source, filling, shape, color, texture, sweetness, saltiness, photo_url, contributor, status, review_note, updated_at) overriding system value select id, created_at, owner, title, title_khmer, description, description_khmer, source, filling, shape, color, texture, sweetness, saltiness, photo_url, contributor, status, review_note, updated_at from json_populate_recordset(null::public.entries, E'[{"id":"beaad5ab-c6a6-4d93-9218-efdfc961c5cd","created_at":"2026-10-03T16:47:42.510147+00:00","owner":"02937456-73ba-4af4-82bb-74f7bd2d82fb","title":"entry add during live test","title_khmer":"english works in khmer fields, តេស្តដើរ","description":"entry add during live url test","description_khmer":"english works in khmer fields, តេស្ដបាន","source":"made up","filling":"none","shape":"none","color":"none","texture":null,"sweetness":null,"saltiness":null,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/02937456-73ba-4af4-82bb-74f7bd2d82fb/7d00c97c-ab5f-4324-b374-3f642cca9aa2.jpg","contributor":"តេណា","status":"pending","review_note":null,"updated_at":null}, 
 {"id":"bc7b72ce-9798-4fb3-8965-f7a0bb3dd8ef","created_at":"2026-10-06T08:08:37.63473+00:00","owner":"757f8cae-6d1e-43f5-b46b-dae0615bc608","title":"dfad","title_khmer":"fafasdfa","description":"faffafa","description_khmer":"dfasfafa","source":"fafaf","filling":"asfaf","shape":"dfaf","color":"adfa","texture":"dafa","sweetness":null,"saltiness":null,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/757f8cae-6d1e-43f5-b46b-dae0615bc608/8e5cfc67-025f-474c-95f1-c55caa4d40f5.jpg","contributor":null,"status":"pending","review_note":null,"updated_at":null}, 
 {"id":"d6f13809-9835-45fe-aad0-a1cec7034e06","created_at":"2026-09-25T19:01:52.791444+00:00","owner":"de54d832-0d89-48de-bfc4-4563bc2c1f9a","title":"Mooncake Ngoyen Egg 1","title_khmer":"នំព្រះខែង៉ូវយ៉េងគ្រប់មុខពងទា ១","description":"The classic mooncake, the one most people picture when they hear the word: a cake rich with many ingredients and many flavors. Its crust is baked and hand-stamped in gold, wrapped around a dense filling of mixed nuts and seeds. At its heart rests a single salted duck egg yolk, baked until firm and gently crumbly: a small full moon, as it has been in mooncakes for generations.","description_khmer":"នំព្រះខែបែបបុរាណ ដែលជាប្រភេទនំដែលមនុស្សភាគច្រើននឹកឃើញភ្លាមៗនៅពេលឮពាក្យនេះ គឺជានំដែលសម្បូរទៅដោយគ្រឿងផ្សំ និងរសជាតិចម្រុះ។ សំបកនំត្រូវបានបោះត្រាដោយដៃ និងដុតឡើងពណ៌មាស រុំព័ទ្ធជុំវិញស្នូលគ្រាប់ធញ្ញជាតិចម្រុះដ៏ណែន។ នៅចំកណ្ដាលនំមានស្នូលពងទាប្រៃមួយគ្រាប់ ដែលត្រូវបានដុតរហូតដល់រឹងល្មម និងផុយតិចៗ ប្រៀបដូចជាដួងច័ន្ទពេញវង់តូចមួយ ដូចដែលតែងតែមាននៅក្នុងនំព្រះខែជាច្រើនជំនាន់មកហើយ។","source":"My uncle''s shop: Tea Tek Bouy Bakery","filling":"mixed nuts and seeds","shape":"square","color":"golden-brown","texture":null,"sweetness":5,"saltiness":null,"photo_url":"/images/mooncake_egg_1.jpg","contributor":"Ly Srun Nguon","status":"published","review_note":null,"updated_at":"2026-11-26T11:34:58.961475+00:00"}, 
 {"id":"63628555-19ad-4686-978f-a98ed017f0b8","created_at":"2026-10-02T18:43:30.591575+00:00","owner":"de54d832-0d89-48de-bfc4-4563bc2c1f9a","title":"Test Entry","title_khmer":"សាកល្បង","description":"Testing add entry to make sure the form works properly","description_khmer":"សាកល្បងមើលថាដើរអត់","source":"Made up test source","filling":"No filling","shape":"No shape","color":"No color","texture":"No texture","sweetness":2,"saltiness":3,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/de54d832-0d89-48de-bfc4-4563bc2c1f9a/eac28696-6769-45c6-ad70-550b3c38e314.jpg","contributor":null,"status":"pending","review_note":null,"updated_at":null}, 
 {"id":"6d40560c-bb8a-46b1-8a6c-ae283ea8a89c","created_at":"2026-10-03T10:40:25.114677+00:00","owner":"02937456-73ba-4af4-82bb-74f7bd2d82fb","title":"សាក","title_khmer":"មើល","description":"ជីវិត","description_khmer":"្ឹនចោស","source":"ដ្ហសបដច្","filling":"ចហឹដហចន","shape":"ចសបចហ","color":"ដស្ុនចហ្ស","texture":"ដឹចនឹ្ក្ដឹ","sweetness":1,"saltiness":null,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/02937456-73ba-4af4-82bb-74f7bd2d82fb/c91f80fb-812f-46b8-b4a5-791f56f8eddd.jpg","contributor":null,"status":"pending","review_note":null,"updated_at":null}, 
 {"id":"8a098e5b-9e95-4e34-bcd4-9eb1c8135e5b","created_at":"2026-10-03T12:32:08.96305+00:00","owner":"02937456-73ba-4af4-82bb-74f7bd2d82fb","title":"Attack this entry","title_khmer":"វាយអិនទ្រីនេះ","description":"Attack this throwaway entry","description_khmer":"វាយបាន","source":"made up","filling":"no filling","shape":"no shape","color":"no color","texture":"no texture","sweetness":3,"saltiness":3,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/02937456-73ba-4af4-82bb-74f7bd2d82fb/852ccd6a-c8e2-4e64-bd29-33a9dea17968.jpg","contributor":null,"status":"pending","review_note":null,"updated_at":null}, 
 {"id":"76bec63a-7cca-46f3-b353-a4fef95aa56d","created_at":"2026-10-03T10:43:03.868254+00:00","owner":"02937456-73ba-4af4-82bb-74f7bd2d82fb","title":"<script>alert(1)</script>","title_khmer":"សាក","description":"<script>alert(1)</script>","description_khmer":"មើល","source":"<script>alert(1)</script>","filling":"<script>alert(1)</script>","shape":"<script>alert(1)</script>","color":"<script>alert(1)</script>","texture":"<script>alert</script>","sweetness":null,"saltiness":null,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/02937456-73ba-4af4-82bb-74f7bd2d82fb/79341e39-8636-451f-8d1f-49df348717fe.jpg","contributor":null,"status":"pending","review_note":null,"updated_at":null}, 
 {"id":"080a8d4f-dae5-41ef-b7cb-0879bcf9d2c3","created_at":"2026-09-25T19:01:52.791444+00:00","owner":"de54d832-0d89-48de-bfc4-4563bc2c1f9a","title":"Mooncake Ngoyen Egg 2","title_khmer":"នំព្រះខែង៉ូវយ៉េងគ្រប់មុខពងទា ២","description":"A premium take on the classic. Only slightly larger than the Ngoyen Egg 1, it holds two egg yolks instead of one, made for a bigger appetite. Cut it open and both yolks lie side by side, wrapped in the same golden, hand-stamped crust and nut-and-seed filling. A second yolk has long marked a richer, more generous mooncake, often the one set aside as a gift or for a larger gathering.","description_khmer":"នេះជាកំណែពិសេសនៃនំព្រះខែបែបបុរាណ។ នំនេះមានទំហំធំជាងង៉ូវយ៉េងពងមួយតែបន្តិចប៉ុណ្ណោះ ប៉ុន្តែមានស្នូលពងទាប្រៃពីរគ្រាប់ជំនួសឱ្យមួយគ្រាប់ ដែលផលិតឡើងសម្រាប់អ្នកចង់ទទួលទានច្រើនជាងមុន។ នៅពេលកាត់ចេញ អ្នកនឹងឃើញស្នូលពងទាប្រៃទាំងពីរតម្រៀបក្បែរគ្នា រុំព័ទ្ធដោយសំបកពណ៌មាសដែលបោះត្រាដោយដៃ និងស្នូលគ្រាប់ធញ្ញជាតិចម្រុះដូចគ្នា។ តាំងពីដើមមក ស្នូលពងទាប្រៃទីពីរតែងតែជាសញ្ញាសម្គាល់នៃនំព្រះខែដែលមានរសជាតិដិត និងសម្បូរបែបជាងមុន ដែលជារឿយៗត្រូវបានទុកជាអំណោយ ឬសម្រាប់ការជួបជុំដែលមានមនុស្សច្រើន។","source":"My uncle''s shop: Tea Tek Bouy Bakery","filling":"mixed nuts and seeds","shape":"square","color":"golden-brown","texture":null,"sweetness":5,"saltiness":null,"photo_url":"/images/mooncake_egg_2.jpg","contributor":"Ly Srun Nguon","status":"published","review_note":null,"updated_at":"2026-11-26T11:34:58.961475+00:00"}, 
 {"id":"2b530229-077a-4c56-b248-bd09212cb421","created_at":"2026-10-03T16:12:29.011629+00:00","owner":"02937456-73ba-4af4-82bb-74f7bd2d82fb","title":"Test khmer become optional","title_khmer":"test","description":"Testing khmer fields become optional","description_khmer":"តេស្ត","source":"None","filling":"None","shape":"None","color":"None","texture":"None","sweetness":null,"saltiness":null,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/02937456-73ba-4af4-82bb-74f7bd2d82fb/01f58826-18c7-4576-b2ec-64fb8e937b9a.jpg","contributor":"null","status":"returned","review_note":"exposed credential","updated_at":null}, 
 {"id":"06f9c649-4bdf-49d5-82f5-bac980698ef0","created_at":"2026-10-25T10:15:10.208119+00:00","owner":"d0492a09-a6b4-42c7-beed-973074740e49","title":"test part 3 for week 10 lab 10","title_khmer":"edit works","description":"test part 3 of lab 10 with new entry","description_khmer":null,"source":"null","filling":"none","shape":"none","color":"none","texture":null,"sweetness":null,"saltiness":null,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/d0492a09-a6b4-42c7-beed-973074740e49/cf126642-1e2f-4d5f-8445-cff284944103.png","contributor":"តេណា","status":"pending","review_note":null,"updated_at":null}, 
 {"id":"2f35d8f3-0c41-4e76-a774-eba2c8a23ce6","created_at":"2026-11-07T11:42:28.438819+00:00","owner":"d0492a09-a6b4-42c7-beed-973074740e49","title":"testing lab 11 publish after adding reasoning notebox","title_khmer":null,"description":"testing lab 11 publish after adding reasoning notebox","description_khmer":null,"source":"enmity","filling":"none","shape":"None","color":"none","texture":null,"sweetness":null,"saltiness":null,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/d0492a09-a6b4-42c7-beed-973074740e49/9658b201-2a73-4aa0-8b58-cf2dcc6d27f1.png","contributor":"តេណា","status":"returned","review_note":null,"updated_at":null}, 
 {"id":"2a17953f-df7c-492e-b0db-5a30997408d1","created_at":"2026-10-30T12:52:59.686021+00:00","owner":"d0492a09-a6b4-42c7-beed-973074740e49","title":"Lab11 part 4","title_khmer":null,"description":"Lab11 part 4\\nReturned pass","description_khmer":null,"source":"enmity","filling":"none","shape":"none","color":"none","texture":null,"sweetness":null,"saltiness":null,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/d0492a09-a6b4-42c7-beed-973074740e49/a110cb78-a293-48a1-8b8c-ff0e24421338.jpg","contributor":"តេណា","status":"published","review_note":null,"updated_at":null}, 
 {"id":"cbbd4903-601b-4366-a3ff-309df45268bd","created_at":"2026-11-07T11:30:32.912232+00:00","owner":"d0492a09-a6b4-42c7-beed-973074740e49","title":"testing lab 11 return with note","title_khmer":null,"description":"testing lab 11 return with note","description_khmer":null,"source":"null","filling":"none","shape":"null","color":"No color","texture":null,"sweetness":null,"saltiness":null,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/d0492a09-a6b4-42c7-beed-973074740e49/9c8deffb-e2c8-4835-860a-ceaaed688612.png","contributor":"តេណា","status":"returned","review_note":"testing to see if reason for returning works\\ntesting live site return works","updated_at":null}, 
 {"id":"89ca415d-2c6b-4bbf-81bf-1040d75b8a35","created_at":"2026-11-03T07:27:56.143154+00:00","owner":"d9768d2a-363e-48cb-b998-737bfc06b4d7","title":"sfdgsdf, test edit while refresh 2","title_khmer":"sfdgsdf","description":"sfdgsdfkhkhbjbkj","description_khmer":"sfdgsdf","source":"sfdgsdf","filling":"sfdgsdf","shape":"sfdgsdf","color":"sfdgsdf","texture":"sfdgsdf","sweetness":1,"saltiness":5,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/d9768d2a-363e-48cb-b998-737bfc06b4d7/1df2ce6a-3936-4e15-b64f-bfd3c9c7d02f.png","contributor":"lyching","status":"pending","review_note":null,"updated_at":null}, 
 {"id":"b4dd9b6a-864b-4ff0-8fca-039a3588904a","created_at":"2026-11-03T07:27:11.077861+00:00","owner":"d9768d2a-363e-48cb-b998-737bfc06b4d7","title":"sfdgsdf","title_khmer":"sfdgsdf","description":"sfdgsdf","description_khmer":"sfdgsdf","source":"sfdgsdf","filling":"sfdgsdf","shape":"sfdgsdf","color":"sfdgsdf","texture":"sfdgsdf","sweetness":5,"saltiness":4,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/d9768d2a-363e-48cb-b998-737bfc06b4d7/ca41ef81-b4bb-41f0-bcb0-773ab509424d.png","contributor":"lyching","status":"returned","review_note":"cleanup for video","updated_at":null}, 
 {"id":"286aa64b-6f18-4d81-acc6-64cfd38602b7","created_at":"2026-11-07T11:35:22.769896+00:00","owner":"d0492a09-a6b4-42c7-beed-973074740e49","title":"testing lab 11 return with no note","title_khmer":null,"description":"testing lab 11 return with note","description_khmer":null,"source":"enmity","filling":"none","shape":"null","color":"None","texture":null,"sweetness":null,"saltiness":null,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/d0492a09-a6b4-42c7-beed-973074740e49/7226c64a-04a9-4981-8f23-52e5cdcdb619.png","contributor":"តេណា","status":"returned","review_note":null,"updated_at":null}, 
 {"id":"543b99ad-04bc-4e5f-a83a-5e1fac45dd04","created_at":"2026-11-07T19:14:28.113798+00:00","owner":"d0492a09-a6b4-42c7-beed-973074740e49","title":"testing lab 12 new edit date","title_khmer":null,"description":"testing lab 12 new edit date\\nedit it to see if it show edit date in /review","description_khmer":null,"source":"made up","filling":"none","shape":"null","color":"None","texture":null,"sweetness":null,"saltiness":null,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/d0492a09-a6b4-42c7-beed-973074740e49/07b62b7d-3893-4f4b-a769-a3cfff38d1f0.png","contributor":"តេណា","status":"pending","review_note":"return to test","updated_at":"2026-11-07T19:15:11.504051+00:00"}, 
 {"id":"20523a2d-7682-4c3a-b9fd-e4c636f2a036","created_at":"2026-11-08T10:17:59.162517+00:00","owner":"d0492a09-a6b4-42c7-beed-973074740e49","title":"test new khmer added for long notices","title_khmer":null,"description":"test new khmer added for long notices\\n\\nediting it to see the sent back for review message in khmer","description_khmer":null,"source":"made up","filling":"null","shape":"No shape","color":"None","texture":"None","sweetness":null,"saltiness":null,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/d0492a09-a6b4-42c7-beed-973074740e49/e797790d-2a78-4d84-9f07-c3ca413868a6.png","contributor":"តេណា","status":"pending","review_note":null,"updated_at":"2026-11-08T10:19:33.985464+00:00"}, 
 {"id":"50405df9-d16c-4163-a650-1d3c176ac85f","created_at":"2026-10-25T11:54:01.551814+00:00","owner":"d0492a09-a6b4-42c7-beed-973074740e49","title":"waiting politely","title_khmer":null,"description":"This entry waits for the reviewer.","description_khmer":null,"source":"attack test","filling":"lotus paste","shape":"round","color":"golden brown","texture":null,"sweetness":null,"saltiness":null,"photo_url":"/images/Mooncake_RoundPeah.jpg","contributor":null,"status":"returned","review_note":"Test entry, taken down before submission","updated_at":null}, 
 {"id":"c2f6d43e-66b8-425d-b996-36a4e922c344","created_at":"2026-11-07T19:59:30.492021+00:00","owner":"02937456-73ba-4af4-82bb-74f7bd2d82fb","title":"test entry for lab 12 return for reviewer","title_khmer":null,"description":"test entry for lab 12 return for reviewer\\n\\ntesting return now 6\\nwtf\\n..\\nedit after publish\\nedit after publish 2","description_khmer":null,"source":"test entry for lab 12 return for reviewer","filling":"test entry for lab 12 return for reviewer","shape":"test entry for lab 12 return for reviewer","color":"test entry for lab 12 return for reviewer","texture":null,"sweetness":null,"saltiness":null,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/02937456-73ba-4af4-82bb-74f7bd2d82fb/6701d03d-7f8b-42b8-8093-f4d725e68f49.png","contributor":"test entry for lab 12 return for reviewer","status":"returned","review_note":"testing return for reviwer","updated_at":"2026-11-07T20:12:50.226031+00:00"}, 
 {"id":"bba475e5-92b3-4d9a-b22d-1f6153f8fe74","created_at":"2026-11-22T16:56:25.917344+00:00","owner":"d0492a09-a6b4-42c7-beed-973074740e49","title":"test","title_khmer":null,"description":"test","description_khmer":null,"source":"test","filling":"test","shape":"test","color":"test","texture":null,"sweetness":null,"saltiness":null,"photo_url":"https://jevaliudfoerrcuszzzu.supabase.co/storage/v1/object/public/photos/d0492a09-a6b4-42c7-beed-973074740e49/db5cfa46-d019-4abe-b1cd-9368e6a9e23d.jpg","contributor":"test","status":"returned","review_note":null,"updated_at":null}, 
 {"id":"fef47f12-75bd-494e-a15d-376e5ca2b2d7","created_at":"2026-09-25T19:01:52.791444+00:00","owner":"de54d832-0d89-48de-bfc4-4563bc2c1f9a","title":"Mooncake Small Peah","title_khmer":"ពាតូច","description":"The smallest of the shop''s three Peah sizes, with the same flaky, layered crust and red 福 stamp as its larger siblings, and the same single salted egg yolk at its center as the Round Peah. It comes in the same three fillings, taro, bean paste or winter melon, simply made smaller: a Peah for one. Taro is the sweetest of the three, winter melon sits in the middle, and bean paste is the gentlest.","description_khmer":"នេះជាទំហំតូចបំផុតក្នុងចំណោមនំពាទាំងបីទំហំរបស់ហាង ដែលមានសំបកស្រទាប់ៗផុយស្រួយ និងត្រាពណ៌ក្រហមអក្សរ 福 ដូចនំពាទំហំធំជាងនេះដែរ ព្រមទាំងមានស្នូលពងទាប្រៃមួយគ្រាប់នៅចំកណ្ដាលដូចពាមូលដែរ។ នំនេះមានជម្រើសស្នូលបីប្រភេទដូចគ្នា គឺត្រាវ សណ្ដែក ឬត្រឡាច គ្រាន់តែធ្វើឡើងក្នុងទំហំតូចជាងមុន ពោលគឺជានំពាសម្រាប់មនុស្សម្នាក់។ ក្នុងចំណោមស្នូលទាំងបី ត្រាវមានរសជាតិផ្អែមជាងគេ ត្រឡាចមានកម្រិតផ្អែមល្មមនៅកណ្ដាល ហើយសណ្ដែកមានរសជាតិស្រាលស្រទន់ជាងគេ។","source":"My uncle''s shop: Tea Tek Bouy Bakery","filling":"taro/bean/winter melon","shape":"round","color":"pale cream with red stamp","texture":null,"sweetness":null,"saltiness":null,"photo_url":"/images/Mooncake_SmallPeah.jpg","contributor":"Ly Srun Nguon","status":"published","review_note":null,"updated_at":"2026-11-26T11:34:58.961475+00:00"}, 
 {"id":"84c66ba6-677d-4bde-993d-76670a9825ba","created_at":"2026-09-25T19:01:52.791444+00:00","owner":"de54d832-0d89-48de-bfc4-4563bc2c1f9a","title":"Mooncake Bean Paste Egg 1","title_khmer":"នំព្រះខែស្នូលសណ្ដែកពងទា ១","description":"A baked mooncake with a smooth, pale bean paste filling, wrapped around a single salted egg yolk. Lighter and milder than the Ngoyen, it has a gentle sweetness that lets the yolk''s saltiness come through clearly. Bean paste is one of the oldest mooncake fillings still made today.","description_khmer":"នំព្រះខែដុតដែលមានស្នូលសណ្ដែកម៉ដ្ឋពណ៌ស្រាល រុំព័ទ្ធជុំវិញស្នូលពងទាប្រៃមួយគ្រាប់។ នំនេះមានរសជាតិស្រាល និងស្រទន់ជាងង៉ូវយ៉េង ជាមួយនឹងភាពផ្អែមស្រទន់ដែលធ្វើឱ្យរសជាតិប្រៃនៃស្នូលពងទាប្រៃលេចចេញយ៉ាងច្បាស់។ ស្នូលសណ្ដែកគឺជាស្នូលនំព្រះខែដ៏ចំណាស់បំផុតមួយប្រភេទដែលនៅតែបន្តធ្វើរហូតមកដល់សព្វថ្ងៃ។","source":"My uncle''s shop: Tea Tek Bouy Bakery","filling":"bean paste","shape":"round","color":"golden-brown","texture":null,"sweetness":2,"saltiness":null,"photo_url":"/images/Mooncake_BeanPaste_Egg1.jpg","contributor":"Ly Srun Nguon","status":"published","review_note":null,"updated_at":"2026-11-26T11:34:58.961475+00:00"}, 
 {"id":"bcc42885-295c-4ca7-80a4-40220df4ab71","created_at":"2026-09-25T19:01:52.791444+00:00","owner":"de54d832-0d89-48de-bfc4-4563bc2c1f9a","title":"Mooncake Lotus Paste Egg 1","title_khmer":"នំព្រះខែស្នូលឈូកពងទា ១","description":"Pure lotus seed paste, the filling most associated with “mooncake” around the world, baked in a golden crust around a single salted egg yolk. Smoother than nut or bean fillings, lotus paste has long been treated as the more refined, formal choice among mooncakes.","description_khmer":"ស្នូលគ្រាប់ឈូកសុទ្ធ ដែលជាស្នូលត្រូវបានផ្សារភ្ជាប់នឹងពាក្យ «នំព្រះខែ» ច្រើនជាងគេនៅជុំវិញពិភពលោក ត្រូវបានដុតក្នុងសំបកពណ៌មាសរុំព័ទ្ធជុំវិញស្នូលពងទាប្រៃមួយគ្រាប់។ ដោយមានសាច់ម៉ដ្ឋរលោងជាងស្នូលគ្រាប់ធញ្ញជាតិ ឬស្នូលសណ្ដែក ស្នូលគ្រាប់ឈូកត្រូវបានចាត់ទុកជាយូរមកហើយថាជាជម្រើសដ៏ប្រណីត និងផ្លូវការជាងគេក្នុងចំណោមនំព្រះខែទាំងឡាយ។","source":"My uncle''s shop: Tea Tek Bouy Bakery","filling":"lotus paste","shape":"round","color":"golden-brown","texture":null,"sweetness":3,"saltiness":null,"photo_url":"/images/Mooncake_LotusPaste_Egg1.jpg","contributor":"Ly Srun Nguon","status":"published","review_note":null,"updated_at":"2026-11-26T11:34:58.961475+00:00"}, 
 {"id":"ba874261-3383-42b3-9971-7e64880c2958","created_at":"2026-09-25T19:01:52.791444+00:00","owner":"de54d832-0d89-48de-bfc4-4563bc2c1f9a","title":"Mooncake Lotus Paste Egg 2","title_khmer":"នំព្រះខែស្នូលឈូកពងទា ២","description":"A slightly larger companion to the Lotus Paste Egg 1, made for anyone who wants a little more of a favorite. Its center holds not one but two salted egg yolks, a pair of small full moons where the first has only one. Around them is the same pure lotus seed paste, smooth and balanced in sweetness, the filling most associated with “mooncake” around the world, all sealed in the same round, golden baked crust. A second yolk has long marked a richer, more generous mooncake, one often chosen as a gift or shared at a larger gathering.","description_khmer":"នេះជានំដែលមានទំហំធំជាងនំព្រះខែស្នូលគ្រាប់ឈូកពងមួយតែបន្តិចប៉ុណ្ណោះ ផលិតឡើងសម្រាប់អ្នកដែលចង់ទទួលទាននំដែលខ្លួនចូលចិត្តឱ្យបានច្រើនជាងមុនបន្តិច។ នៅចំកណ្ដាលនំមិនមែនមានតែមួយទេ ប៉ុន្តែមានស្នូលពងទាប្រៃដល់ទៅពីរគ្រាប់ ប្រៀបដូចជាដួងច័ន្ទពេញវង់តូចៗមួយគូ ជំនួសឱ្យមួយដូចប្រភេទដំបូង។ នៅជុំវិញនោះគឺជាស្នូលគ្រាប់ឈូកសុទ្ធដូចគ្នា ដែលមានសាច់ម៉ដ្ឋរលោង និងមានរសជាតិផ្អែមល្មមសមស្រប ជាស្នូលដែលត្រូវបានផ្សារភ្ជាប់នឹងពាក្យ «នំព្រះខែ» ច្រើនជាងគេនៅជុំវិញពិភពលោក ដោយទាំងអស់នេះត្រូវបានរុំបិទជិតក្នុងសំបកដុតមូលពណ៌មាសដូចគ្នា។ តាំងពីដើមមក ស្នូលពងទាប្រៃទីពីរតែងតែជាសញ្ញាសម្គាល់នៃនំព្រះខែដែលមានរសជាតិដិត និងសម្បូរបែបជាងមុន ដែលជារឿយៗត្រូវបានជ្រើសរើសជាអំណោយ ឬចែករំលែកក្នុងការជួបជុំដែលមានមនុស្សច្រើន។","source":"My uncle''s shop: Tea Tek Bouy Bakery","filling":"lotus paste","shape":"round","color":"golden-brown","texture":null,"sweetness":3,"saltiness":null,"photo_url":"/images/Mooncake_LotusPaste_Egg2.jpg","contributor":"Ly Srun Nguon","status":"published","review_note":null,"updated_at":"2026-11-26T11:34:58.961475+00:00"}, 
 {"id":"8ca19c7e-912b-47f9-9e35-0741b5068b75","created_at":"2026-09-25T19:01:52.791444+00:00","owner":"de54d832-0d89-48de-bfc4-4563bc2c1f9a","title":"Mooncake Pandan Lotus Paste Egg 1","title_khmer":"នំព្រះខែស្នូលឈូកស្លឹកតយពងទា ១","description":"Unlike the baked mooncakes in this collection, this one is never baked. It is a snow skin mooncake: a soft, chewy glutinous-rice skin, tinted and flavored green with pandan, wrapped around lotus paste and a salted egg custard center. Served chilled rather than at room temperature, it is a lighter, more modern variation, closer to Southeast Asian dessert traditions than to the older baked styles.","description_khmer":"ខុសពីនំព្រះខែដុតផ្សេងទៀតនៅក្នុងកម្រងនេះ នំមួយនេះមិនត្រូវបានដុតឡើយ។ វាជានំព្រះខែសំបកព្រិល ដែលមានសំបកធ្វើពីម្សៅអង្ករដំណើបទន់ស្វិត មានពណ៌បៃតង និងក្លិនរសជាតិពីស្លឹកតយ រុំព័ទ្ធជុំវិញស្នូលគ្រាប់ឈូក និងស្នូលគ្រីមពងទាប្រៃនៅចំកណ្ដាល។ នំនេះត្រូវបានដាក់បម្រើទាំងត្រជាក់ជំនួសឱ្យសីតុណ្ហភាពធម្មតា ហើយជាប្រភេទនំដែលមានរសជាតិស្រាល និងទាន់សម័យជាងមុន ដែលមានលក្ខណៈជិតស្និទ្ធនឹងប្រពៃណីបង្អែមអាស៊ីអាគ្នេយ៍ជាងនំដុតបែបបុរាណ។","source":"My uncle''s shop: Tea Tek Bouy Bakery","filling":"lotus paste","shape":"square","color":"green","texture":null,"sweetness":4,"saltiness":null,"photo_url":"/images/Mooncake_PandanLotusPaste_Egg1.jpg","contributor":"Ly Srun Nguon","status":"published","review_note":null,"updated_at":"2026-11-26T11:34:58.961475+00:00"}, 
 {"id":"5f1bf829-efab-472a-bbdf-0725ea382286","created_at":"2026-09-25T19:01:52.791444+00:00","owner":"de54d832-0d89-48de-bfc4-4563bc2c1f9a","title":"Mooncake Big Peah","title_khmer":"ពាធំ","description":"The largest of the shop''s three Peah sizes. Peah are Teochew-style flaky pastries, made from alternating layers of water dough and oil dough folded into thin, delicate sheets: a completely different craft from the thick baked crust of the other mooncakes. The Big Peah holds two salted egg yolks at its center, wrapped in the customer''s choice of taro, bean paste or winter melon, the same three fillings offered in every Peah size. Taro is the sweetest of the three, winter melon sits in the middle, and bean paste is the gentlest.","description_khmer":"នេះជាទំហំធំបំផុតក្នុងចំណោមនំពាទាំងបីទំហំរបស់ហាង។ ពាគឺជានំសំបកស្រទាប់ៗផុយស្រួយបែបទាជីវ ដែលធ្វើឡើងពីការបត់ម្សៅទឹក និងម្សៅប្រេងឆ្លាស់គ្នាជាស្រទាប់ស្ដើងៗដ៏ប្រណីត ដែលជាសិល្បៈធ្វើនំខុសគ្នាទាំងស្រុងពីសំបកដុតក្រាស់របស់នំព្រះខែប្រភេទផ្សេងទៀត។ ពាធំមានស្នូលពងទាប្រៃពីរគ្រាប់នៅចំកណ្ដាល រុំព័ទ្ធដោយស្នូលតាមជម្រើសរបស់អតិថិជនរវាងត្រាវ សណ្ដែក ឬត្រឡាច ដែលជាស្នូលទាំងបីប្រភេទដូចគ្នាដែលមានផ្តល់ជូនសម្រាប់នំពាគ្រប់ទំហំ។ ក្នុងចំណោមស្នូលទាំងបី ត្រាវមានរសជាតិផ្អែមជាងគេ ត្រឡាចមានកម្រិតផ្អែមល្មមនៅកណ្ដាល ហើយសណ្ដែកមានរសជាតិស្រាលស្រទន់ជាងគេ។","source":"My uncle''s shop: Tea Tek Bouy Bakery","filling":"taro/bean/winter melon","shape":"round","color":"pale cream with red stamp","texture":null,"sweetness":null,"saltiness":null,"photo_url":"/images/Moocake_BigPeah.jpg","contributor":"Ly Srun Nguon","status":"published","review_note":null,"updated_at":"2026-11-26T11:34:58.961475+00:00"}, 
 {"id":"0690809f-c81b-4156-b6ff-72ca3faade91","created_at":"2026-09-25T19:01:52.791444+00:00","owner":"de54d832-0d89-48de-bfc4-4563bc2c1f9a","title":"Mooncake Round Peah","title_khmer":"ពាមូល","description":"A mid-sized Peah with the same layered Teochew crust as the Big Peah, stamped in red with 福, “fortune” or “blessing”. It holds a single salted egg yolk, wrapped in whichever of the three traditional fillings the customer chooses: taro, bean paste or winter melon. Taro is the sweetest of the three, winter melon sits in the middle, and bean paste is the gentlest.","description_khmer":"នំពាទំហំកណ្ដាលដែលមានសំបកស្រទាប់ៗបែបទាជីវដូចពាធំដែរ និងមានបោះត្រាពណ៌ក្រហមអក្សរ 福 ដែលមានន័យថា «សំណាងល្អ» ឬ «ពរជ័យ»។ នំនេះមានស្នូលពងទាប្រៃមួយគ្រាប់ រុំព័ទ្ធដោយស្នូលប្រពៃណីមួយក្នុងចំណោមបីប្រភេទតាមការជ្រើសរើសរបស់អតិថិជន គឺត្រាវ សណ្ដែក ឬត្រឡាច។ ក្នុងចំណោមស្នូលទាំងបី ត្រាវមានរសជាតិផ្អែមជាងគេ ត្រឡាចមានកម្រិតផ្អែមល្មមនៅកណ្ដាល ហើយសណ្ដែកមានរសជាតិស្រាលស្រទន់ជាងគេ។","source":"My uncle''s shop: Tea Tek Bouy Bakery","filling":"taro/bean/winter melon","shape":"round","color":"pale cream with red stamp","texture":null,"sweetness":null,"saltiness":null,"photo_url":"/images/Mooncake_RoundPeah.jpg","contributor":"Ly Srun Nguon","status":"published","review_note":null,"updated_at":"2026-11-26T11:34:58.961475+00:00"}]');

insert into public.reviewers (user_id) overriding system value select user_id from json_populate_recordset(null::public.reviewers, '[{"user_id":"02937456-73ba-4af4-82bb-74f7bd2d82fb"}]');

alter table public.entries add constraint entries_sweetness_check CHECK (((sweetness >= 1) AND (sweetness <= 5))) NOT VALID;
alter table public.entries add constraint entries_saltiness_check CHECK (((saltiness >= 1) AND (saltiness <= 5))) NOT VALID;
alter table public.entries add constraint entries_title_length CHECK (((char_length(TRIM(BOTH FROM title)) >= 1) AND (char_length(TRIM(BOTH FROM title)) <= 120))) NOT VALID;
alter table public.entries add constraint entries_description_length CHECK (((char_length(TRIM(BOTH FROM description)) >= 1) AND (char_length(TRIM(BOTH FROM description)) <= 10000))) NOT VALID;
alter table public.entries add constraint entries_source_length CHECK (((char_length(TRIM(BOTH FROM source)) >= 1) AND (char_length(TRIM(BOTH FROM source)) <= 300))) NOT VALID;
alter table public.entries add constraint entries_filling_length CHECK (((char_length(TRIM(BOTH FROM filling)) >= 1) AND (char_length(TRIM(BOTH FROM filling)) <= 120))) NOT VALID;
alter table public.entries add constraint entries_shape_length CHECK (((char_length(TRIM(BOTH FROM shape)) >= 1) AND (char_length(TRIM(BOTH FROM shape)) <= 120))) NOT VALID;
alter table public.entries add constraint entries_color_length CHECK (((char_length(TRIM(BOTH FROM color)) >= 1) AND (char_length(TRIM(BOTH FROM color)) <= 120))) NOT VALID;
alter table public.entries add constraint entries_texture_length CHECK (((texture IS NULL) OR ((char_length(TRIM(BOTH FROM texture)) >= 1) AND (char_length(TRIM(BOTH FROM texture)) <= 120)))) NOT VALID;
alter table public.entries add constraint entries_title_khmer_length CHECK (((title_khmer IS NULL) OR ((char_length(TRIM(BOTH FROM title_khmer)) >= 1) AND (char_length(TRIM(BOTH FROM title_khmer)) <= 500)))) NOT VALID;
alter table public.entries add constraint entries_description_khmer_length CHECK (((description_khmer IS NULL) OR ((char_length(TRIM(BOTH FROM description_khmer)) >= 1) AND (char_length(TRIM(BOTH FROM description_khmer)) <= 6000)))) NOT VALID;
alter table public.entries add constraint entries_contributor_length CHECK (((contributor IS NULL) OR ((char_length(TRIM(BOTH FROM contributor)) >= 1) AND (char_length(TRIM(BOTH FROM contributor)) <= 120)))) NOT VALID;
alter table public.entries add constraint entries_status_check CHECK ((status = ANY (ARRAY['pending'::text, 'published'::text, 'returned'::text]))) NOT VALID;
alter table public.entries add constraint entries_owner_fkey FOREIGN KEY (owner) REFERENCES auth.users(id) NOT VALID;
alter table public.reviewers add constraint reviewers_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) NOT VALID;

alter table public.entries enable row level security;
alter table public.reviewers enable row level security;

drop policy if exists "anyone can read published entries" on public.entries;
create policy "anyone can read published entries" on public.entries as PERMISSIVE for SELECT to public
  using (((status = 'published'::text) OR (( SELECT auth.uid() AS uid) = owner) OR ( SELECT is_reviewer() AS is_reviewer)));

drop policy if exists "owners add their own entries" on public.entries;
create policy "owners add their own entries" on public.entries as PERMISSIVE for INSERT to authenticated
  with check (((( SELECT auth.uid() AS uid) = owner) AND (status = 'pending'::text)));

drop policy if exists "owners delete their own entries" on public.entries;
create policy "owners delete their own entries" on public.entries as PERMISSIVE for DELETE to public
  using ((auth.uid() = owner));

drop policy if exists "owners edit their own entries" on public.entries;
create policy "owners edit their own entries" on public.entries as PERMISSIVE for UPDATE to authenticated
  using ((( SELECT auth.uid() AS uid) = owner))
  with check (((( SELECT auth.uid() AS uid) = owner) AND ((status = 'pending'::text) OR ( SELECT is_reviewer() AS is_reviewer))));

drop policy if exists "contributors delete their own photos" on storage.objects;
create policy "contributors delete their own photos" on storage.objects as PERMISSIVE for DELETE to authenticated
  using (((bucket_id = 'photos'::text) AND ((storage.foldername(name))[1] = ( SELECT (auth.uid())::text AS uid))));

drop policy if exists "contributors upload into their own folder" on storage.objects;
create policy "contributors upload into their own folder" on storage.objects as PERMISSIVE for INSERT to authenticated
  with check (((bucket_id = 'photos'::text) AND ((storage.foldername(name))[1] = ( SELECT (auth.uid())::text AS uid))));

CREATE TRIGGER entries_set_updated_at BEFORE INSERT OR UPDATE ON public.entries FOR EACH ROW EXECUTE FUNCTION set_entry_updated_at();

revoke all on table public.entries from anon, authenticated;
grant delete, insert, maintain, references, select, trigger, truncate, update on table public.entries to anon;
grant delete, insert, maintain, references, select, trigger, truncate, update on table public.entries to authenticated;
revoke all on table public.reviewers from anon, authenticated;
grant delete, insert, maintain, references, select, trigger, truncate, update on table public.reviewers to anon;
grant delete, insert, maintain, references, select, trigger, truncate, update on table public.reviewers to authenticated;

revoke all on function is_reviewer() from public, anon, authenticated;
grant execute on function is_reviewer() to public;
grant execute on function is_reviewer() to anon;
grant execute on function is_reviewer() to authenticated;
revoke all on function review_entry(uuid,text,text) from public, anon, authenticated;
grant execute on function review_entry(uuid,text,text) to authenticated;
revoke all on function set_entry_updated_at() from public, anon, authenticated;
grant execute on function set_entry_updated_at() to public;
grant execute on function set_entry_updated_at() to anon;
grant execute on function set_entry_updated_at() to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('photos', 'photos', 't', '5242880', '{image/jpeg,image/png,image/webp}') on conflict (id) do nothing;

commit;
