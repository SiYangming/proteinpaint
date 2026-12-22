import Cocoa
import WebKit

final class AppDelegate: NSObject, NSApplicationDelegate, WKNavigationDelegate {
    let port = ProcessInfo.processInfo.environment["PP_PORT"] ?? "3456"
    lazy var pageURL = URL(string: "http://127.0.0.1:\(port)/")!
    var window: NSWindow!
    var webView: WKWebView!
    var statusLabel: NSTextField!

    func applicationDidFinishLaunching(_ notification: Notification) {
        setupMenu()
        buildWindow()
        window.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
        statusLabel.stringValue = "Starting PlantOmicsBrowser…"
        DispatchQueue.global(qos: .userInitiated).async {
            self.startIfNeeded()
        }
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool {
        true
    }

    func setupMenu() {
        let main = NSMenu()
        let appItem = NSMenuItem()
        main.addItem(appItem)
        let appMenu = NSMenu()
        appItem.submenu = appMenu
        appMenu.addItem(withTitle: "Quit PlantOmicsBrowser", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")

        let viewItem = NSMenuItem()
        main.addItem(viewItem)
        let viewMenu = NSMenu(title: "View")
        viewItem.submenu = viewMenu
        viewMenu.addItem(withTitle: "Reload", action: #selector(reloadPage), keyEquivalent: "r")
        NSApp.mainMenu = main
    }

    func buildWindow() {
        let frame = NSRect(x: 80, y: 60, width: 1440, height: 900)
        window = NSWindow(
            contentRect: frame,
            styleMask: [.titled, .closable, .miniaturizable, .resizable],
            backing: .buffered,
            defer: false
        )
        window.title = "PlantOmicsBrowser"
        window.minSize = NSSize(width: 960, height: 640)
        window.setFrameAutosaveName("PlantOmicsBrowser")

        let config = WKWebViewConfiguration()
        webView = WKWebView(frame: window.contentView!.bounds, configuration: config)
        webView.autoresizingMask = [.width, .height]
        webView.navigationDelegate = self
        webView.isHidden = true
        window.contentView?.addSubview(webView)

        statusLabel = NSTextField(wrappingLabelWithString: "")
        statusLabel.frame = NSRect(x: 40, y: 420, width: 1360, height: 60)
        statusLabel.font = NSFont.systemFont(ofSize: 16)
        statusLabel.alignment = .center
        window.contentView?.addSubview(statusLabel)
    }

    func repoRoot() -> URL {
        if let env = ProcessInfo.processInfo.environment["POB_ROOT"], !env.isEmpty {
            return URL(fileURLWithPath: env, isDirectory: true)
        }
        var url = URL(fileURLWithPath: CommandLine.arguments[0]).resolvingSymlinksInPath()
        if !url.path.hasPrefix("/") {
            url = URL(fileURLWithPath: FileManager.default.currentDirectoryPath).appendingPathComponent(url.path)
        }
        let fm = FileManager.default
        for _ in 0..<8 {
            url.deleteLastPathComponent()
            if fm.fileExists(atPath: url.appendingPathComponent("start.sh").path) {
                return url
            }
        }
        return url
    }

    func healthy() -> Bool {
        let url = URL(string: "http://127.0.0.1:\(port)/healthcheck")!
        let sem = DispatchSemaphore(value: 0)
        var ok = false
        var request = URLRequest(url: url, timeoutInterval: 3)
        request.httpMethod = "GET"
        URLSession.shared.dataTask(with: request) { _, response, _ in
            if let http = response as? HTTPURLResponse, http.statusCode == 200 {
                ok = true
            }
            sem.signal()
        }.resume()
        _ = sem.wait(timeout: .now() + 4)
        return ok
    }

    func startIfNeeded() {
        if healthy() {
            showPage()
            return
        }
        let root = repoRoot()
        let start = root.appendingPathComponent("start.sh")
        let runDir = root.appendingPathComponent("run", isDirectory: true)
        try? FileManager.default.createDirectory(at: runDir, withIntermediateDirectories: true)
        let logURL = runDir.appendingPathComponent("desktop.log")
        FileManager.default.createFile(atPath: logURL.path, contents: nil)
        let process = Process()
        process.executableURL = URL(fileURLWithPath: "/bin/sh")
        process.arguments = ["-c", "nohup \"$1\" >> \"$2\" 2>&1 &", "sh", start.path, logURL.path]
        process.currentDirectoryURL = root
        do {
            try process.run()
            process.waitUntilExit()
        } catch {
            fail("Could not start \(start.path)\n\(error.localizedDescription)")
            return
        }
        for _ in 0..<90 {
            if healthy() {
                showPage()
                return
            }
            Thread.sleep(forTimeInterval: 1)
        }
        fail("PlantOmicsBrowser did not become ready. See \(logURL.path)")
    }

    func showPage() {
        DispatchQueue.main.async {
            self.statusLabel.stringValue = "Loading the browser…"
            self.webView.isHidden = false
            self.webView.load(URLRequest(url: self.pageURL))
        }
    }

    func fail(_ message: String) {
        DispatchQueue.main.async {
            self.statusLabel.stringValue = message
            let alert = NSAlert()
            alert.messageText = "PlantOmicsBrowser"
            alert.informativeText = message
            alert.runModal()
        }
    }

    @objc func reloadPage() {
        webView.reload()
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        statusLabel.isHidden = true
    }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        statusLabel.isHidden = false
        statusLabel.stringValue = error.localizedDescription
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        statusLabel.isHidden = false
        statusLabel.stringValue = error.localizedDescription
    }
}

let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.setActivationPolicy(.regular)
app.run()
