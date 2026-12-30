// Lives in the owner's own Google account (script.google.com), not on the site. It does two things for কোথায়:
//   1. backup: four times a day it puts a copy of everything on the site into Google Drive, folder "Kothay backup"
//   2. mail: it sends the mails of the site, from this Google account (at most 100 a day on a free one)
// Three Script Properties (Project Settings) belong to it, never to this file: SITE, such as https://kothay.example, BACKUP_KEY and MAIL_KEY,
// the same words as in Cloudflare. How to set it up: README.md. Run `start` once by hand.
const DAYS = 30; // how long the daily copies stay

const prop = (name) => PropertiesService.getScriptProperties().getProperty(name) || "";
const ask = (path) => UrlFetchApp.fetch(prop("SITE").replace(/\/+$/, "") + "/backup/" + path, { headers: { Authorization: "Bearer " + prop("BACKUP_KEY") }, followRedirects: false });

function start() {
  ScriptApp.getProjectTriggers().filter((t) => t.getHandlerFunction() === "backup").forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("backup").timeBased().everyHours(6).create();
  backup();
}

// When something here fails, Google writes a mail to the owner of the script
function backup() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  // Google stops a script after six minutes. What is not done by then waits for the next time
  const end = Date.now() + 4 * 60000, day = Utilities.formatDate(new Date(), "Asia/Dhaka", "yyyy-MM-dd");
  const home = folder(DriveApp.getRootFolder(), "Kothay backup"), lists = folder(home, "data"), files = folder(home, "files");
  const got = ask("data").getBlob(), data = JSON.parse(got.getDataAsString("UTF-8")), name = "kothay-" + day + ".json.gz";
  const before = list(lists.getFilesByName(name));
  lists.createFile(Utilities.gzip(got, name));
  before.forEach((f) => f.setTrashed(true));

  // A photo or video never changes, so each is fetched once. One of the last day waits: its post may not be written yet
  const settled = data.made - 86400;
  for (const kind of ["photos", "pictures", "clips"]) {
    const last = Number(prop("last " + kind)), todo = data.tables[kind].filter((r) => r.id > last && (r.at || 0) < settled && r.size !== 0).sort((a, b) => a.id - b.id);
    for (const r of todo) {
      if (Date.now() > end) return;
      save(files, kind, r.id);
      if (kind === "clips") save(files, "films", r.id);
      PropertiesService.getScriptProperties().setProperty("last " + kind, String(r.id));
    }
  }
  if (!before.length) tidy(lists, files, data.tables);
  ask("done");
}

const save = (files, kind, id) => files.createFile(ask(kind + "/" + id).getBlob().setName(kind + "-" + id));
const list = (it) => { const all = []; while (it.hasNext()) all.push(it.next()); return all; };
const folder = (where, name) => { const it = where.getFoldersByName(name); return it.hasNext() ? it.next() : where.createFolder(name); };

// Once a day: old copies go, and so do the photos and videos that their owners have taken away. Drive keeps them in its bin for 30 days more
function tidy(lists, files, tables) {
  list(lists.getFiles()).filter((f) => f.getDateCreated().getTime() < Date.now() - DAYS * 86400000).forEach((f) => f.setTrashed(true));
  const here = {}, all = list(files.getFiles());
  for (const kind of ["photos", "pictures", "clips"]) for (const r of tables[kind]) here[kind + "-" + r.id] = here[(kind === "clips" ? "films" : kind) + "-" + r.id] = true;
  const gone = all.filter((f) => !here[f.getName()]);
  if (gone.length > 20 && gone.length > all.length / 5) throw new Error("ব্যাকআপ: সাইট থেকে একসাথে " + gone.length + "টা ছবি বা ভিডিও নেই হয়ে গেছে। কপিগুলো মোছা হয়নি। আগে সাইট দেখুন।");
  gone.forEach((f) => f.setTrashed(true));
}

// The site posts here to send a mail. Deployed as a web app that runs as the owner and that anyone may call; without the key it does nothing
function doPost(e) {
  let said = "no";
  try {
    const m = JSON.parse(e.postData.contents), key = prop("MAIL_KEY");
    if (key.length < 32 || m.key !== key) return ContentService.createTextOutput(said);
    said = "failed";
    MailApp.sendEmail({ to: String(m.to), subject: String(m.subject).slice(0, 200), body: String(m.text).slice(0, 5000), name: "কোথায়" });
    said = "ok";
  } catch (x) { console.error(x); }
  return ContentService.createTextOutput(said);
}
