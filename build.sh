set -eu
cd "$(dirname "$0")"
node scripts/index.mjs
node --check lab.js
stage=$(mktemp -d)
dest="$stage/Tavern Academy.app/Contents"
mkdir -p "$dest/MacOS" "$dest/Resources"
cp study.js notebook.js card-placeholder.svg changes.js art.js viewer.js lab.css catalog.js digest.js lab.js wiki.js features.js index.html pool.js snapshot.js "$dest/Resources/"
cp -R frames illustrations "$dest/Resources/"
cat > "$dest/Info.plist" <<PLIST
<plist version="1.0"><dict>
<key>CFBundleExecutable</key><string>Tavern Academy</string>
<key>CFBundleIdentifier</key><string>local.tavernlab.academy</string>
<key>CFBundleName</key><string>Tavern Academy</string>
<key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleVersion</key><string>1</string>
<key>NSHighResolutionCapable</key><true/>
</dict></plist>
PLIST
swiftc -module-cache-path /tmp/tavernlab-swift-cache main.swift -o "$dest/MacOS/Tavern Academy"
codesign --force --sign - "$stage/Tavern Academy.app"
ditto "$stage/Tavern Academy.app" "Tavern Academy.app"
