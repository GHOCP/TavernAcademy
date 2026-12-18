import Cocoa
import WebKit
let app = NSApplication.shared
class Delegate: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKScriptMessageHandler {
    let window = NSWindow(contentRect: NSRect(x:0,y:0,width:1180,height:800),styleMask:[.titled,.closable,.miniaturizable,.resizable],backing:.buffered,defer:false)
    let web = WKWebView()
    let directoryFile = Bundle.main.bundleURL.deletingLastPathComponent().appendingPathComponent("resources/sources.json")
    let cache = FileManager.default.urls(for:.applicationSupportDirectory,in:.userDomainMask)[0].appendingPathComponent("TavernLab/pool.json")
    func applicationDidFinishLaunching(_ notification: Notification) {
        let bar = NSMenu()
        app.mainMenu = bar
        for (name, items) in [("Tavern Academy",[("Quit Tavern Academy","terminate:","q")]),("Edit",[("Cut","cut:","x"),("Copy","copy:","c"),("Paste","paste:","v"),("Select All","selectAll:","a")])] {
            let sub = NSMenu(title:name)
            bar.addItem(withTitle:name,action:nil,keyEquivalent:"").submenu = sub
            for (label,action,key) in items {sub.addItem(withTitle:label,action:Selector(action),keyEquivalent:key)}
        }
        window.title = "Tavern Academy"
        window.minSize = NSSize(width:1020,height:600)
        window.appearance = NSAppearance(named:.darkAqua)
        window.isReleasedWhenClosed = false
        let root = window.contentView!
        web.frame = root.bounds
        web.autoresizingMask = [.width, .height]
        root.addSubview(web)
        web.navigationDelegate = self
        web.configuration.userContentController.add(self,name:"refresh")
        web.configuration.userContentController.add(self,name:"directory")
        web.configuration.userContentController.add(self,name:"digest")
        let dir = Bundle.main.resourceURL!
        web.loadFileURL(dir.appendingPathComponent("index.html"),allowingReadAccessTo:dir)
        window.center()
        window.makeKeyAndOrderFront(nil)
        app.activate(ignoringOtherApps:true)
    }
    func webView(_ view:WKWebView,didFinish navigation:WKNavigation!){
        if let bytes = try? Data(contentsOf:directoryFile), let str = String(data:bytes,encoding:.utf8) {
            web.callAsyncJavaScript("loadDirectory(JSON.parse(str))",arguments:["str":str],in:nil,in:.page){_ in}
        }
        if let bytes = try? Data(contentsOf:cache),let str = String(data:bytes,encoding:.utf8){
            web.callAsyncJavaScript("restore(JSON.parse(str))",arguments:["str":str],in:nil,in:.page){_ in}
        } else {web.evaluateJavaScript("checkAge()")}
    }
    func webView(_ view:WKWebView,decidePolicyFor action:WKNavigationAction,decisionHandler:@escaping(WKNavigationActionPolicy)->Void){
        if let url = action.request.url,url.scheme=="https" {NSWorkspace.shared.open(url);decisionHandler(.cancel)} else {decisionHandler(.allow)}
    }
    func userContentController(_ controller:WKUserContentController,didReceive message:WKScriptMessage){
        if message.name == "digest" || message.name == "directory" {
            guard message.frameInfo.isMainFrame, let url = message.frameInfo.request.url, url.isFileURL,
                  url.standardizedFileURL.path == Bundle.main.resourceURL?.appendingPathComponent("index.html").standardizedFileURL.path else {return}
        }
        if message.name == "digest" {
            let root = directoryFile.deletingLastPathComponent()
            let archive = root.appendingPathComponent("digests",isDirectory:true)
            guard let requested = message.body as? String else {return}
            let names = (try? FileManager.default.contentsOfDirectory(atPath:archive.path)) ?? []
            let dates = names.filter {
                $0.range(of:"^[0-9]{4}-[0-9]{2}-[0-9]{2}[.]json$",options:.regularExpression) != nil
            }.map { String($0.prefix(10)) }.sorted(by:>)
            var raw = ""
            if requested == "read" {
                raw = (try? String(contentsOf:root.appendingPathComponent("digest.json"),encoding:.utf8)) ?? ""
            } else if dates.contains(requested) {
                let file = archive.appendingPathComponent(requested+".json")
                if (try? file.resourceValues(forKeys:[.isSymbolicLinkKey]).isSymbolicLink) == false {
                    raw = (try? String(contentsOf:file,encoding:.utf8)) ?? ""
                }
            }
            let builds = requested == "read" ? (try? String(contentsOf:root.appendingPathComponent("creator-builds.json"),encoding:.utf8)) : nil
            web.callAsyncJavaScript("if(builds) loadCreatorBuilds(builds); receiveDigest(raw,dates,requested)",arguments:[
                "builds":builds ?? "",
                "raw":raw,"dates":dates,"requested":requested
            ],in:nil,in:.page){_ in}
            return
        }
        if message.name == "directory" {
            guard let rows = message.body as? [[String]], rows.allSatisfy({
                $0.count == 4 && !$0[0].isEmpty && !$0[1].isEmpty &&
                ["Creator","Platform"].contains($0[3]) &&
                ($0[2].isEmpty || (URL(string:$0[2])?.scheme == "https" && URL(string:$0[2])?.host != nil))
            }), let data = try? JSONSerialization.data(withJSONObject:rows,options:[.prettyPrinted,.withoutEscapingSlashes]),
            (try? data.write(to:directoryFile,options:.atomic)) != nil else {
                web.evaluateJavaScript("directorySaved(false)")
                return
            }
            web.evaluateJavaScript("directorySaved(true)")
            return
        }
        Task { @MainActor in
            do {
                let (bytes,_) = try await URLSession.shared.data(from:URL(string:"https://api.hearthstonejson.com/v1/latest/enUS/cards.json")!)
                let rows = try JSONSerialization.jsonObject(with:bytes) as? [[String:Any]] ?? []
                let subset = rows.filter{$0["isBattlegroundsPoolMinion"] as? Bool == true || $0["isBattlegroundsPoolSpell"] as? Bool == true || $0["type"] as? String == "HERO" || $0["battlegroundsSkinParentId"] != nil || $0["type"] as? String == "HERO_POWER"}
                web.callAsyncJavaScript("return JSON.stringify(update(cards))",arguments:["cards":subset],in:nil,in:.page) { [self] result in
                do {
                    guard let json = try result.get() as? String else { return }
                    try FileManager.default.createDirectory(at:cache.deletingLastPathComponent(),withIntermediateDirectories:true)
                    try Data(json.utf8).write(to:cache,options:.atomic)
                } catch { web.evaluateJavaScript("stamp('Cache write failed')") }
                }
            } catch {_ = try? await web.evaluateJavaScript("stamp('Refresh or cache write failed')")}
        }
    }
    func applicationShouldTerminateAfterLastWindowClosed(_ sender:NSApplication)->Bool {true}
}
let delegate = Delegate()
app.delegate = delegate
app.setActivationPolicy(.regular)
app.run()
