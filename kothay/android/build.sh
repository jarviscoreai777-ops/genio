#!/usr/bin/env bash
# Makes the Android app.
#   The real one:  KEY=/path/kothay.jks KEY_PASS=... bash build.sh https://kothaybd.com 1
#                  The number goes up by one with every new version. Every version must be signed with the same key: keep the key and its
#                  password in two safe places outside this folder. Without them nobody can ever give people a newer version
#   A test copy:   bash build.sh            shows the demo of home/ from inside the app, signed with a key made for this copy only, so an older
#                  copy has to leave the phone first. With KEY and KEY_PASS (a key for test copies, never the real one) the next copy, made
#                  with bash build.sh "" 2, goes over the one before
# Needs Java, and either the Android SDK (ANDROID_HOME), or Ubuntu's own packages and the names of Android 16 in one file:
#   apt install aapt apksigner zipalign dalvik-exchange libandroid-23-java
#   ANDROID_JAR=android-all-16-….jar from https://repo1.maven.org/maven2/org/robolectric/android-all/
set -euo pipefail
cd "$(dirname "$0")"
site=${1:-} number=${2:-1} id=${APP_ID:-bd.kothay} name=কোথায় out=${OUT:-kothay.apk} KEY=${KEY:-} tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
if [ -n "$site" ]; then [[ $site =~ ^https://[a-z0-9.-]+$ ]] || { echo "The address looks like https://kothaybd.com, with nothing after it"; exit 1; }; site=$site/
else id=$id.demo name="কোথায় ডেমো" out=${OUT:-kothay-demo.apk}; fi

if [ -n "${ANDROID_HOME:-}" ]; then tools=$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -1); PATH=$tools:$PATH; jar=${ANDROID_JAR:-$(ls -d "$ANDROID_HOME"/platforms/android-3[6-9]*/android.jar | sort -V | head -1)} looks=$jar
else jar=${ANDROID_JAR:?Set ANDROID_HOME or ANDROID_JAR} looks=/usr/lib/android-sdk/platforms/android-23/android.jar; fi

mkdir -p "$tmp/gen" "$tmp/classes" "$tmp/dex" "$tmp/assets" "$tmp/res"
cp -r res/. "$tmp/res"
cat > "$tmp/res/values/words.xml" <<XML
<?xml version="1.0" encoding="utf-8"?>
<resources><string name="name">$name</string><string name="site">$site</string><string name="host">$(sed 's|https://||; s|/$||' <<< "$site")</string><string name="no_app">এটা খোলার অ্যাপ ফোনে নেই</string></resources>
XML
cp ../public/offline.html "$tmp/assets/"
cp AndroidManifest.xml "$tmp"
[ -n "$site" ] || { mkdir "$tmp/assets/www"; cp -r ../home/. "$tmp/assets/www"; sed -i '/<!-- links:/,/<!-- end of links -->/d' "$tmp/AndroidManifest.xml"; }

aapt2 compile --dir "$tmp/res" -o "$tmp/res.zip"
aapt2 link -I "$looks" --manifest "$tmp/AndroidManifest.xml" --rename-manifest-package "$id" --min-sdk-version 24 --target-sdk-version 36 --version-code "$number" --version-name "$number.0" \
  -A "$tmp/assets" -0 webp -0 woff2 -0 wasm --java "$tmp/gen" -o "$tmp/app.apk" "$tmp/res.zip"
javac -nowarn -Xlint:-options --release 8 -classpath "$jar" -d "$tmp/classes" $(find java "$tmp/gen" -name '*.java')
if command -v d8 > /dev/null; then d8 --release --min-api 24 --lib "$jar" --output "$tmp/dex" $(find "$tmp/classes" -name '*.class'); else dalvik-exchange --dex --min-sdk-version=24 --output="$tmp/dex/classes.dex" "$tmp/classes"; fi
(cd "$tmp/dex" && zip -q -X ../app.apk classes.dex)
zipalign -f 4 "$tmp/app.apk" "$tmp/even.apk"
if [ -z "$site$KEY" ]; then KEY=$tmp/test.jks KEY_PASS=only-for-tests; keytool -genkeypair -keystore "$KEY" -storepass "$KEY_PASS" -keyalg RSA -keysize 2048 -validity 10000 -alias app -dname CN=Test 2> /dev/null; fi
export KEY_PASS
apksigner sign --ks "${KEY:?Set KEY to the file of the key}" --ks-pass env:KEY_PASS --out "$out" "$tmp/even.apk"
rm -f "$out.idsig"
echo "$out: $(du -h "$out" | cut -f1)"
