# Experiment 6: Express Server Serving Separate HTML Pages

## Aim
Use Express routes and asynchronous `fs.readFile()` to serve separate HTML files.

## Install and run
```powershell
npm install
npm start
```
Visit `/`, `/about`, and `/contact` at `http://localhost:3000`. Any other path returns 404.

## Result
Each route serves its corresponding file from `public/`; file read errors are logged and return 500.
