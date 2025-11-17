
const fs = require('fs')
const path = require('path')

const root = process.cwd()

const dirs = [
  '__int_tests__',
  '__mocks__',
  '__tests__',
  'coverage',
  'dist',
  'docs/api',
  'public',
  'scripts/deployment',
  'src',

  'html',
  'static'
]

const files = [
  { p: 'index.js', content: 'console.log("index.js")\n' },
  { p: 'package.json', content: '{\n  "name": "my-project",\n  "version": "1.0.0"\n}\n' },
  { p: 'README.md', content: '# Project\n' },
  { p: 'src/app.js', content: '// src entry\n' },

  { p: 'html/index.html', content: '<!doctype html>\n<html>\n<head>\n  <meta charset="utf-8"/>\n  <title>App</title>\n  <link rel="stylesheet" href="../static/style.css">\n</head>\n<body>\n  <div id="app">Hello</div>\n  <script src="../static/script.js"></script>\n</body>\n</html>\n' },
  { p: 'static/script.js', content: 'console.log("script.js loaded")\n' },
  { p: 'static/script.ts', content: 'const msg: string = "script.ts";\nconsole.log(msg);\n' },
  { p: 'static/style.css', content: 'body{font-family:Arial,Helvetica,sans-serif}\n#app{padding:10px}\n' },

  { p: 'go.mod', content: 'module golang-todo-app\n\ngo 1.20\n' },
  { p: 'go.sum', content: '' },
  { p: 'main.go', content: 'package main\n\nimport "fmt"\n\nfunc main(){\n    fmt.Println("golang-todo-app")\n}\n' },
  { p: 'golang-todo-app', content: '# placeholder for built binary\n' }
]

for (const d of dirs) {
  const full = path.join(root, d)
  fs.mkdirSync(full, { recursive: true })
  console.log('Created dir:', full)
}

for (const f of files) {
  const full = path.join(root, f.p)
  fs.mkdirSync(path.dirname(full), { recursive: true })
  try {
    fs.writeFileSync(full, f.content, { flag: 'wx' }) // don't overwrite existing files
    console.log('Created file:', full)
  } catch (err) {
    if (err && err.code === 'EEXIST') console.log('Skipped (exists):', full)
    else throw err
  }
}

console.log('Ez.')
