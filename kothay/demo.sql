-- Sample places for trying the site on your own computer. Never run this on the live database.
DELETE FROM listings WHERE demo = 1;
INSERT INTO listings (type, slug, name, district, area, area_en, address, lat, lng, acc, spot_at, phone, about, tags, foods, price, opens, closes, status, plan, paid_until, demo, created_at, updated_at) VALUES
('restaurant','demo-r1','নমুনা রেস্টুরেন্ট ১','dhaka','ধানমন্ডি','Dhanmondi','',23.7465,90.3760,10,unixepoch(),'8801700000001','','বিরিয়ানি|বাংলা খাবার','কাচ্চি|তেহারি|বোরহানি',350,10,23,'approved','max',unixepoch()+31536000,1,unixepoch(),unixepoch()),
('restaurant','demo-r2','নমুনা রেস্টুরেন্ট ২','dhaka','মিরপুর','Mirpur','',23.8069,90.3687,10,unixepoch(),'8801700000002','','কাবাব','শিক কাবাব|নান',220,16,26,'approved','normal',unixepoch()+31536000,1,unixepoch(),unixepoch()),
('restaurant','demo-r3','নমুনা রেস্টুরেন্ট ৩','dhaka','উত্তরা','Uttara','',23.8759,90.3795,10,unixepoch(),'8801700000003','','ক্যাফে','কফি|কেক',180,8,22,'approved',NULL,0,1,unixepoch(),unixepoch()),
('hotel','demo-h1','নমুনা হোটেল ১','coxs-bazar','কলাতলী','Kolatoli','',21.4170,91.9830,10,unixepoch(),'8801700000004','','সমুদ্রের কাছে|সুইমিং পুল','',4500,NULL,NULL,'approved','pro',unixepoch()+31536000,1,unixepoch(),unixepoch()),
('hotel','demo-h2','নমুনা হোটেল ২','coxs-bazar','লাবণী','Laboni','',21.4290,91.9710,10,unixepoch(),'8801700000005','','সমুদ্রের কাছে|ফ্যামিলি রুম','',2500,NULL,NULL,'approved',NULL,0,1,unixepoch(),unixepoch()),
('hotel','demo-h3','নমুনা হোটেল ৩','sylhet','জিন্দাবাজার','Zindabazar','',24.8950,91.8690,10,unixepoch(),'8801700000006','','পাহাড়ের দৃশ্য','',2000,NULL,NULL,'approved',NULL,0,1,unixepoch(),unixepoch());
INSERT INTO posts (listing_id, title, text, at, made) SELECT id, 'আজকের কাচ্চি ৳৩০০', 'দুপুর ১২টা থেকে', unixepoch(), unixepoch() FROM listings WHERE slug = 'demo-r1';
