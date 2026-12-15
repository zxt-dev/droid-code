# Droid Code

A lightweight code editor built for Android. Installable web app (PWA) that works offline.

**Open on your phone:** https://zxt-dev.github.io/droid-code/ in Chrome, then menu > *Install app* / *Add to Home screen*.

## Features
- Syntax highlighting (JS/TS/JSON, Python, HTML/XML, CSS and more)
- Symbol bar above the keyboard: Tab, brackets, quotes, undo/redo and common code symbols
- Tabs, line numbers, auto-indent, adjustable font size
- Find, replace, replace all
- Live preview for .html, .js (console output) and .css
- Open files from your phone, save to Downloads, files persist on the device
- Share text from other apps into the editor
- Android back button closes menus and preview

## Live preview (new)
The editor has a preview mode button (top right) that cycles Code, Split and Preview. The preview updates as you type.

Previews: HTML apps, React (.jsx), JavaScript (console), CSS, Python (runs in the browser), Markdown, SVG, JSON tree, CSV tables, Mermaid diagrams, Android XML layouts (approximate phone screen), 3D models (.obj, .stl, .glb, .gltf), images, audio and video.

Native Kotlin, Java, Dart and Swift code cannot run in a browser. Preview those screens as an Android XML layout or a web/React version. Libraries for React, Python and 3D load from a CDN, so those previews need internet the first time.

## Mixed languages
- **Multi-file projects:** an HTML file's linked `.css`, `.js`, `.py`, `.sql` files and images are pulled in from your open files. Editing `style.css` or `app.js` previews the HTML page that uses it.
- **Embedded Python and SQL in HTML:** `<script type="text/python">` and `<script type="text/sql">` blocks run in order, share one SQLite database (`db` in Python), and show their output under the block. Page JavaScript can call `await sql("select ...")` and `await py("code")`.
- **Python files** can `import` other project files and use `db`. `.sql` files run on their own and show result tables.
- Use the **Demo** button in the menu for a working example. Java source cannot run in a browser (JavaScript can).

## GitHub (in the app)
Menu > **GitHub**: paste a fine-grained personal access token (Contents: read and write, Actions: read, Metadata: read). The token is stored only on your device.
- Lists your repos with the latest build result (check or cross)
- **Open** loads a repo into the editor and previews it instantly
- **Commit changes** pushes edited files back; **Push this file** sends any file to `owner/repo:path`
- **Live** opens the repo's GitHub Pages site

## Notebook cells
Menu > **Notebook** creates a `.nb` file. Cells are Python, SQL, JS, HTML or Text; Python and SQL share one database and JS cells can call `await sql("...")`. Edit cells in the preview and tap the play button, or **Run all**. The file is plain text with `#%% python` style markers, so it can be committed to GitHub.

## Gateway (open from another app)
When another app such as Forge Engine opens Droid Code in a new window and sends files, a prompt asks you to allow them. The files appear in a folder and the preview opens full screen, for example a game, its scripts, scene data and 3D models. Droid Code only listens to the window that opened it. See `gateway.js`.

## More features
- **Themes:** Menu > Theme cycles dark, light, AMOLED.
- **Snippets:** Menu > Snippets inserts ready-made code at the cursor.
- **Export ZIP:** Menu > Export ZIP bundles every file (name files like `folder/file.js` to make folders).
- **Publish:** with GitHub connected, Menu > Publish puts the open HTML page (plus the files it uses) on GitHub Pages and gives you a link.
- **Offline Python:** the Android APK bundles Python and SQLite; the web app downloads them on first use.
- Privacy policy: https://zxt-dev.github.io/droid-code/privacy.html

## Languages
- **Run offline in the app:** JavaScript, TypeScript, Python, SQL, Lua, C/C++ (JSCPP, a subset), HTML/CSS/React, Markdown and more. The Android APK bundles these; the website downloads them on first use.
- **Run in the cloud (tap Run in cloud, internet needed):** Java, Kotlin, Go, Rust, C#, Swift, Dart, Ruby, PHP, Perl, R, Haskell, Scala, Bash and others, using the free public Judge0 service. Your code is sent there only after you confirm.
- Notebook cells also support TypeScript, Lua and C/C++.

## More offline languages
Go (Yaegi), Ruby, C/C++ (subset), Scheme (BiwaScheme) and Prolog (Tau Prolog) run offline in the Android app. For Prolog, add queries as lines starting with `?-`, or define `main`. Notebook cells support Go, Ruby, Scheme and Prolog too.

## Every language
Menu > **Languages** lists every supported language with a starter file. On device (offline): Python, JavaScript, TypeScript, SQL, Lua, Ruby, Scheme, Prolog and, in the Android app, C/C++, Go and Java. Cloud (internet, asks before sending code): Kotlin, Rust, Swift, C#, PHP, Dart, R, Perl, Haskell, Scala, Bash, Groovy, Clojure, Elixir, Erlang, OCaml, F#, VB.NET, Pascal, Fortran, COBOL, D, Lisp, Octave, BASIC and more.

## PHP
PHP 8.3 now runs on device (WebAssembly build from WordPress Playground). On the Android app it is fully offline; on the website the engine file downloads on first use.

## Clojure
Clojure (Scittle interpreter) runs on device: `.clj`, `.cljs` files and notebook cells. Bundled offline in the Android app.

## Python packages
`numpy` and `pandas` work in Python files, notebooks and HTML Python blocks. They are bundled offline in the Android app; the website downloads them on first use. Other Pyodide packages download on first use when online.
